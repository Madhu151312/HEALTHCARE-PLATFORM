resource "aws_backup_selection" "healthcare" {
  iam_role_arn = aws_iam_role.backup.arn
  name         = "${var.project_name}-${var.environment}-selection"
  plan_id      = aws_backup_plan.healthcare.id
  resources = [
    var.rds_arn,
    var.efs_arn
  ]
}