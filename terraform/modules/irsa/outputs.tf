output "alb_role_arn" {
  value = module.healthcare_alb_irsa.iam_role_arn
}

output "external_dns_role_arn" {
  value = module.healthcare_external_dns_irsa.iam_role_arn
}

output "cluster_autoscaler_role_arn" {
  value = module.healthcare_cluster_autoscaler_irsa.iam_role_arn
}

output "ebs_csi_role_arn" {
  value = module.healthcare_ebs_csi_irsa.iam_role_arn
}