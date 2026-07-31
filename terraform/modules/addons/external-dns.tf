resource "helm_release" "healthcare_external_dns" {

  name       = "external-dns"
  repository = "https://kubernetes-sigs.github.io/external-dns"
  chart      = "external-dns"
  namespace  = "kube-system"

  timeout = 900

  set = [{
    name  = "provider"
    value = "aws"
    }

    , {
      name  = "aws.region"
      value = var.aws_region
    }

    , {
      name  = "serviceAccount.create"
      value = "true"
    }

    , {
      name  = "serviceAccount.name"
      value = "external-dns"
    }

    , {
      name  = "serviceAccount.annotations.eks\\.amazonaws\\.com/role-arn"
      value = var.external_dns_role_arn
    }
  ]

}