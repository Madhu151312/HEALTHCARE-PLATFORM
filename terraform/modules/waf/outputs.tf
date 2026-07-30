output "waf_arn" {
  value = aws_wafv2_web_acl.healthcare_waf.arn
}

output "waf_name" {
  value = aws_wafv2_web_acl.healthcare_waf.name
}