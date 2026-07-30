resource "aws_db_instance" "healthcare_postgres" {
  identifier            = "${var.project_name}-${var.environment}-postgres"
  engine                = "postgres"
  engine_version        = "17"
  instance_class        = "db.t3.medium"
  allocated_storage     = 100
  max_allocated_storage = 500
  storage_type          = "gp3"
  storage_encrypted     = true
  kms_key_id            = var.kms_key_arn
  username              = var.db_username
  password              = var.db_password
  db_subnet_group_name  = aws_db_subnet_group.healthcare_db_subnet_group.name
  vpc_security_group_ids = [
    aws_security_group.healthcare_rds_sg.id
  ]
  parameter_group_name         = aws_db_parameter_group.healthcare_postgres_parameters.name
  backup_retention_period      = 7
  deletion_protection          = true
  multi_az                     = true
  performance_insights_enabled = true
  enabled_cloudwatch_logs_exports = [
    "postgresql"
  ]
  skip_final_snapshot = false
  publicly_accessible = false
  tags                = local.common_tags
}