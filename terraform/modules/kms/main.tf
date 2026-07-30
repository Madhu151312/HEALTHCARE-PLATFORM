resource "aws_kms_key" "healthcare" {
  description             = "Healthcare Platform KMS Key"
  deletion_window_in_days = 30
  enable_key_rotation     = true
  tags = merge(
    local.common_tags,
    {
      Name = "${local.name}-kms"
    }
  )
}

resource "aws_kms_alias" "healthcare" {
  name          = "alias/${local.name}"
  target_key_id = aws_kms_key.healthcare.key_id
}

