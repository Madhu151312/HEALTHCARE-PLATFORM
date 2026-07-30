resource "aws_ecr_repository" "healthcare_repository" {
  for_each             = toset(var.repositories)
  name                 = each.value
  image_tag_mutability = "IMMUTABLE"
  image_scanning_configuration {
    scan_on_push = true
  }
  encryption_configuration {
    encryption_type = "KMS"
    kms_key         = var.kms_key_arn
  }
  tags = merge(
    local.common_tags,
    {
      Name = each.value
    }
  )
}

resource "aws_ecr_lifecycle_policy" "healthcare_repository_policy" {
  for_each   = aws_ecr_repository.healthcare_repository
  repository = each.value.name
  policy     = file("${path.module}/lifecycle-policy.json")
}

