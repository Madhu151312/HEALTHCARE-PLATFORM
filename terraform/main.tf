module "vpc" {
  source       = "./modules/vpc"
  project_name = var.project_name
  environment  = var.environment
  vpc_cidr     = var.vpc_cidr
  public_subnets = [
    "10.0.1.0/24",
    "10.0.2.0/24"
  ]
  private_subnets = [
    "10.0.11.0/24",
    "10.0.12.0/24"
  ]
}

module "kms" {
  source = "./modules/kms"
  project_name = var.project_name
  environment = var.environment
}

module "s3" {
  source = "./modules/s3"
  buckets = [
    "healthcare-tf-state",
    "healthcare-backups",
    "healthcare-medical-reports",
    "healthcare-artifacts",
    "healthcare-audit"
  ]
}

module "ecr" {
  source="./modules/ecr"
  project_name=var.project_name
  environment=var.environment
  repositories=[
    "frontend",
    "api-gateway",
    "auth-service",
    "patient-service",
    "doctor-service",
    "appointment-service",
    "billing-service",
    "notification-service"
  ]
}

module "cloudwatch" {
  source="./modules/cloudwatch"
  project_name=var.project_name
  environment=var.environment
}

module "eks" {
  source="./modules/eks"
  project_name=var.project_name
  environment=var.environment
  vpc_id=module.vpc.vpc_id
  private_subnet_ids=module.vpc.private_subnet_ids
  kms_key_arn=module.kms.kms_key_arn
}

module "rds" {
  source="./modules/rds"
  project_name=var.project_name
  environment=var.environment
  vpc_id=module.vpc.vpc_id
  private_subnet_ids=module.vpc.private_subnet_ids
  kms_key_arn=module.kms.kms_key_arn
}

module "redis" {
  source="./modules/redis"
  project_name=var.project_name
  environment=var.environment
  private_subnet_ids=module.vpc.private_subnet_ids
}

