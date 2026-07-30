output "rds_parameter_name" {
  value = aws_ssm_parameter.rds_endpoint.name
}

output "redis_parameter_name" {
  value = aws_ssm_parameter.redis_endpoint.name
}