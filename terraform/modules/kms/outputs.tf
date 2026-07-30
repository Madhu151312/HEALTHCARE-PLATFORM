output "kms_key_arn" {
  value = aws_kms_key.healthcare.arn
}
output "kms_key_id" {
  value = aws_kms_key.healthcare.id
}
output "kms_alias" {
  value = aws_kms_alias.healthcare.name
}