resource "aws_acm_certificate" "healthcare_certificate" {
  domain_name       = var.domain_name
  validation_method = "DNS"
  lifecycle {
    create_before_destroy = true
  }
  tags = local.common_tags
}

resource "aws_route53_record" "healthcare_certificate_validation" {
  for_each = {
    for dvo in aws_acm_certificate.healthcare_certificate.domain_validation_options :
    dvo.domain_name => {
      name   = dvo.resource_record_name
      type   = dvo.resource_record_type
      record = dvo.resource_record_value
    }
  }
  zone_id         = var.hosted_zone_id
  allow_overwrite = true
  name            = each.value.name
  type            = each.value.type
  ttl             = 300
  records         = [each.value.record]
}

resource "aws_acm_certificate_validation" "healthcare_validation" {
  certificate_arn = aws_acm_certificate.healthcare_certificate.arn
  validation_record_fqdns = [
    for record in aws_route53_record.healthcare_certificate_validation :
    record.fqdn
  ]
}