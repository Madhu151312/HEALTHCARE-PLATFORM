resource "aws_backup_plan" "healthcare" {
  name = "${var.project_name}-${var.environment}-plan"
  rule {
    rule_name         = "daily-backup"
    target_vault_name = aws_backup_vault.healthcare.name
    schedule          = "cron(0 2 * * ? *)"
    lifecycle {
      delete_after = 30
    }
  }
  tags = local.common_tags
}