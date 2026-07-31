resource "aws_db_subnet_group" "healthcare_db_subnet_group" {
  name       = "${var.project_name}-${var.environment}-db-subnet-group"
  subnet_ids = var.private_subnet_ids
  tags       = local.common_tags
}