locals {
  common_tags = {
    Project     = var.project_name
    Environment = var.environment
    ManagedBy   = "Terraform"
  }

  bucket_names = {
    terraform_state = "${var.project_name}-${var.environment}-tf-state"
    artifacts       = "${var.project_name}-${var.environment}-artifacts"
    medical_reports = "${var.project_name}-${var.environment}-medical-reports"
    backups         = "${var.project_name}-${var.environment}-backups"
    audit           = "${var.project_name}-${var.environment}-audit"
  }
}