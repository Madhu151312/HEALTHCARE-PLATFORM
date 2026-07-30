resource "aws_secretsmanager_secret" "healthcare_application" {
  name                    = "${var.project_name}-${var.environment}-application"
  description             = "Healthcare platform application secrets"
  kms_key_id              = var.kms_key_arn
  recovery_window_in_days = 7
  tags                    = local.common_tags
}

resource "aws_secretsmanager_secret_version" "healthcare_application" {
  secret_id = aws_secretsmanager_secret.healthcare_application.id
  secret_string = jsonencode({
    DB_USERNAME    = var.db_username
    DB_PASSWORD    = var.db_password
    REDIS_PASSWORD = var.redis_password
    JWT_SECRET     = var.jwt_secret
  })
}