resource "aws_eks_cluster" "this" {

  name = local.cluster_name

  version = var.cluster_version

  role_arn = var.eks_cluster_role_arn

  enabled_cluster_log_types = [

    "api",

    "audit",

    "authenticator",

    "controllerManager",

    "scheduler"

  ]

  vpc_config {

    subnet_ids = var.private_subnet_ids

    endpoint_private_access = true

    endpoint_public_access = true

    public_access_cidrs = [
      "YOUR_PUBLIC_IP/32"
    ]
  }

  kubernetes_network_config {

    service_ipv4_cidr = "172.20.0.0/16"

  }

  encryption_config {

    provider {

      key_arn = var.kms_key_arn

    }

    resources = [

      "secrets"

    ]

  }

  tags = local.common_tags

}