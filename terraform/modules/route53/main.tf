resource "aws_route53_zone" "healthcare_zone" {
  name = var.domain_name
  tags = local.common_tags
}

resource "aws_route53_record" "healthcare_alias" {
  zone_id = aws_route53_zone.healthcare_zone.zone_id
  name    = var.domain_name
  type    = "A"
  alias {
    name                   = var.alb_dns_name
    zone_id                = var.alb_zone_id
    evaluate_target_health = true
  }
}