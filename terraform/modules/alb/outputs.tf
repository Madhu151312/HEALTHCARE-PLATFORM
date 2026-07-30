output "alb_security_group_id" {
  value = aws_security_group.healthcare_alb_sg.id
}

output "alb_logs_bucket" {
  value = aws_s3_bucket.healthcare_alb_logs.bucket
}