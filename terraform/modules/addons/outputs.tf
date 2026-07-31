output "monitoring_release" {
  value = helm_release.healthcare_monitoring.name
}
output "argocd_release" {
  value = helm_release.healthcare_argocd.name
}