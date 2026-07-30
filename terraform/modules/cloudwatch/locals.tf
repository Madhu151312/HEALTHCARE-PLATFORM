locals {
  common_tags = {
    Project     = var.project_name
    Environment = var.environment
    ManagedBy   = "Terraform"
  }
  log_groups = [
    "application",
    "audit",
    "eks",
    "jenkins",
    "alb",
    "rds"
  ]
}