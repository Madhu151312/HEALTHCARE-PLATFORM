module "healthcare_eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 21.0"

  name               = local.cluster_name
  kubernetes_version = var.cluster_version

  endpoint_public_access  = true
  endpoint_private_access = true

  vpc_id     = var.vpc_id
  subnet_ids = var.private_subnet_ids

  authentication_mode                      = "API_AND_CONFIG_MAP"
  enable_cluster_creator_admin_permissions = true

  enabled_log_types = [
    "api",
    "audit",
    "authenticator",
    "controllerManager",
    "scheduler"
  ]

  create_cloudwatch_log_group            = true
  cloudwatch_log_group_retention_in_days = 30

  encryption_config = {
    resources        = ["secrets"]
    provider_key_arn = var.kms_key_arn
  }
  enable_irsa             = true
  eks_managed_node_groups = local.managed_node_groups
  addons                  = local.eks_addons
  tags                    = local.common_tags
}