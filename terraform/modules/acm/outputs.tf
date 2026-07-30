output "certificate_arn" {
  value = aws_acm_certificate_validation.healthcare_validation.certificate_arn
}