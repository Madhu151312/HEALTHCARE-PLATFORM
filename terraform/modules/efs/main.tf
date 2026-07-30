resource "aws_efs_file_system" "healthcare_efs" {
  creation_token   = "${var.project_name}-${var.environment}"
  encrypted        = true
  kms_key_id       = var.kms_key_arn
  performance_mode = "generalPurpose"
  throughput_mode  = "elastic"
  tags = merge(
    local.common_tags,
    {
      Name = "${var.project_name}-${var.environment}-efs"
    }
  )
}