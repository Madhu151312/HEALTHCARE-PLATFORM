resource "aws_s3_bucket" "bucket" {
  for_each = toset(var.buckets)
  bucket = each.value
}

resource "aws_s3_bucket_versioning" "versioning" {
  for_each = aws_s3_bucket.bucket
  bucket = each.value.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "this" {
  for_each = aws_s3_bucket.bucket
  bucket = each.value.id
  rule {
    apply_server_side_encryption_by_default {
      kms_master_key_id = var.kms_key
      sse_algorithm = "aws:kms"
    }
  }
}

