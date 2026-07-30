resource "helm_release" "healthcare_monitoring" {
  name             = "monitoring"
  repository       = "https://prometheus-community.github.io/helm-charts"
  chart            = "kube-prometheus-stack"
  namespace        = "monitoring"
  create_namespace = true
  timeout          = 1800
  values = [
    file("${path.module}/prometheus-values.yaml")
  ]

}