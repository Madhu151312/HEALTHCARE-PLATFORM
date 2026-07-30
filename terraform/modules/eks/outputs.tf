output "cluster_name" {
  value = module.healthcare_eks.cluster_name
}

output "cluster_endpoint" {
  value = module.healthcare_eks.cluster_endpoint
}

output "cluster_security_group_id" {
  value = module.healthcare_eks.cluster_security_group_id
}

output "oidc_provider" {
  value = module.healthcare_eks.oidc_provider
}
output "cluster_arn" {
  value = module.healthcare_eks.cluster_arn
}

output "cluster_version" {
  value = module.healthcare_eks.cluster_version
}

output "oidc_provider_arn" {
  value = module.healthcare_eks.oidc_provider_arn
}

output "cluster_certificate_authority_data" {
  value     = module.healthcare_eks.cluster_certificate_authority_data
  sensitive = true
}

output "node_security_group_id" {
  value = module.healthcare_eks.node_security_group_id
}