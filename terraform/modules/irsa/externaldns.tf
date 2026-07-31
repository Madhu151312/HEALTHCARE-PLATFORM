module "healthcare_external_dns_irsa" {
  source                     = "terraform-aws-modules/iam/aws//modules/iam-role-for-service-accounts-eks"
  version                    = "~> 5.60.0"
  role_name                  = "${var.project_name}-${var.environment}-external-dns"
  attach_external_dns_policy = true
  oidc_providers = {
    eks = {
      provider_arn = var.oidc_provider_arn
      namespace_service_accounts = [
        "kube-system:external-dns"
      ]
    }
  }
}