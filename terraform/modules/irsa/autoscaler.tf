module "healthcare_cluster_autoscaler_irsa" {
  source                           = "terraform-aws-modules/iam/aws//modules/iam-role-for-service-accounts-eks"
  version                          = "~> 5.60.0"
  role_name                        = "${var.project_name}-${var.environment}-cluster-autoscaler"
  attach_cluster_autoscaler_policy = true
  cluster_autoscaler_cluster_names = [
    "${var.project_name}-${var.environment}-eks"
  ]
  oidc_providers = {
    eks = {
      provider_arn = var.oidc_provider_arn
      namespace_service_accounts = [
        "kube-system:cluster-autoscaler"
      ]
    }
  }
}