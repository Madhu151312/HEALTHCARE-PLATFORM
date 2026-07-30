resource "aws_s3_bucket" "healthcare_alb_logs" {
  bucket = "${var.project_name}-${var.environment}-alb-logs"
  tags   = local.common_tags
}

resource "aws_s3_bucket_versioning" "healthcare_alb_logs" {
  bucket = aws_s3_bucket.healthcare_alb_logs.id
  versioning_configuration {
    status = "Enabled"
  }
}