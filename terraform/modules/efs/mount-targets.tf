resource "aws_efs_mount_target" "healthcare" {
  count          = length(var.private_subnet_ids)
  file_system_id = aws_efs_file_system.healthcare_efs.id
  subnet_id      = var.private_subnet_ids[count.index]
  security_groups = [
    aws_security_group.healthcare_efs.id
  ]
}