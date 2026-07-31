resource "aws_backup_vault" "healthcare" {
  name        = "${var.project_name}-${var.environment}-vault"
  kms_key_arn = var.kms_key_arn
  tags        = local.common_tags
}