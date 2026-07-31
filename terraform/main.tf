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
  source       = "./modules/kms"
  project_name = var.project_name
  environment  = var.environment
}

module "s3" {
  source       = "./modules/s3"
  project_name = var.project_name
  environment  = var.environment
  kms_key_arn  = module.kms.kms_key_arn
  buckets = [
    "healthcare-tf-state-${data.aws_caller_identity.current.account_id}",
    "healthcare-artifacts-${data.aws_caller_identity.current.account_id}",
    "healthcare-backups-${data.aws_caller_identity.current.account_id}",
    "healthcare-medical-reports-${data.aws_caller_identity.current.account_id}",
    "healthcare-audit-${data.aws_caller_identity.current.account_id}"
  ]
}

module "ecr" {
  source       = "./modules/ecr"
  project_name = var.project_name
  environment  = var.environment
  kms_key_arn  = module.kms.kms_key_arn
  repositories = [
    "healthcare/auth-service",
    "healthcare/patient-service",
    "healthcare/doctor-service",
    "healthcare/appointment-service",
    "healthcare/billing-service",
    "healthcare/notification-service",
    "healthcare/api-gateway",
    "healthcare/frontend"
  ]
}

module "cloudwatch" {
  source       = "./modules/cloudwatch"
  project_name = var.project_name
  environment  = var.environment
  kms_key_arn  = module.kms.kms_key_arn
}

module "iam" {
  source       = "./modules/iam"
  project_name = var.project_name
  environment  = var.environment
}

module "eks" {
  source               = "./modules/eks"
  project_name         = var.project_name
  environment          = var.environment
  vpc_id               = module.vpc.vpc_id
  private_subnet_ids   = module.vpc.private_subnet_ids
  kms_key_arn          = module.kms.kms_key_arn
  eks_cluster_role_arn = module.iam.eks_cluster_role_arn
  eks_node_role_arn    = module.iam.eks_node_role_arn
  ebs_csi_role_arn     = module.irsa.ebs_csi_role_arn
  cluster_version      = "1.33"
}



module "rds" {
  source             = "./modules/rds"
  project_name       = var.project_name
  environment        = var.environment
  vpc_id             = module.vpc.vpc_id
  private_subnet_ids = module.vpc.private_subnet_ids
  kms_key_arn        = module.kms.kms_key_arn
  db_username        = var.db_username
  db_password        = var.db_password
}


module "irsa" {
  source            = "./modules/irsa"
  project_name      = var.project_name
  environment       = var.environment
  oidc_provider_arn = module.eks.oidc_provider_arn
  oidc_provider_url = module.eks.oidc_provider
}

module "addons" {
  source                      = "./modules/addons"
  cluster_name                = module.eks.cluster_name
  cluster_endpoint            = module.eks.cluster_endpoint
  cluster_ca                  = module.eks.cluster_certificate_authority_data
  cluster_token               = data.aws_eks_cluster_auth.healthcare.token
  aws_region                  = var.aws_region
  vpc_id                      = module.vpc.vpc_id
  external_dns_role_arn       = module.irsa.external_dns_role_arn
  cluster_autoscaler_role_arn = module.irsa.cluster_autoscaler_role_arn
  alb_irsa_role_arn           = module.irsa.alb_role_arn

}

data "aws_eks_cluster_auth" "healthcare" {
  name = module.eks.cluster_name
}

data "aws_caller_identity" "current" {}

module "redis" {
  source             = "./modules/redis"
  project_name       = var.project_name
  environment        = var.environment
  vpc_id             = module.vpc.vpc_id
  private_subnet_ids = module.vpc.private_subnet_ids
  redis_auth_token   = var.redis_auth_token
}


module "secrets_manager" {
  source       = "./modules/secrets-manager"
  project_name = var.project_name
  environment  = var.environment
  kms_key_arn  = module.kms.kms_key_arn

  db_username = var.db_username
  db_password = var.db_password

  redis_password = var.redis_password
  jwt_secret     = var.jwt_secret
}

module "efs" {
  source                     = "./modules/efs"
  project_name               = var.project_name
  environment                = var.environment
  vpc_id                     = module.vpc.vpc_id
  private_subnet_ids         = module.vpc.private_subnet_ids
  kms_key_arn                = module.kms.kms_key_arn
  eks_node_security_group_id = module.eks.node_security_group_id
}

module "backup" {
  source       = "./modules/backup"
  project_name = var.project_name
  environment  = var.environment
  kms_key_arn  = module.kms.kms_key_arn
  rds_arn      = module.rds.rds_arn
  efs_arn      = module.efs.efs_arn
}

module "ssm" {
  source             = "./modules/ssm"
  project_name       = var.project_name
  environment        = var.environment
  eks_node_role_name = module.iam.eks_node_role_name
  rds_endpoint       = module.rds.rds_endpoint
  redis_endpoint     = module.redis.redis_endpoint
}