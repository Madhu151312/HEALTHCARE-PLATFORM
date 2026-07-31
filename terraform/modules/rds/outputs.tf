output "rds_endpoint" {
  value = aws_db_instance.healthcare_postgres.address
}

output "rds_port" {
  value = aws_db_instance.healthcare_postgres.port
}

output "rds_security_group_id" {
  value = aws_security_group.healthcare_rds_sg.id
}

output "rds_arn" {
  value = aws_db_instance.healthcare_postgres.arn
}