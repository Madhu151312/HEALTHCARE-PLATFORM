output "application_secret_arn" {
  value = aws_secretsmanager_secret.healthcare_application.arn
}

output "application_secret_name" {
  value = aws_secretsmanager_secret.healthcare_application.name
}