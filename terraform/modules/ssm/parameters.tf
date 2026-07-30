resource "aws_ssm_parameter" "rds_endpoint" {
  name  = "/${var.project_name}/${var.environment}/database/endpoint"
  type  = "String"
  value = var.rds_endpoint
  tags  = local.common_tags
}

resource "aws_ssm_parameter" "redis_endpoint" {
  name  = "/${var.project_name}/${var.environment}/redis/endpoint"
  type  = "String"
  value = var.redis_endpoint
  tags  = local.common_tags
}