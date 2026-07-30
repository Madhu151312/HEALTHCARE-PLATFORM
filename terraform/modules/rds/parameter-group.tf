resource "aws_db_parameter_group" "healthcare_postgres_parameters" {
  name   = "${var.project_name}-${var.environment}-postgres"
  family = "postgres17"
  parameter {
    name  = "log_connections"
    value = "1"
  }
}