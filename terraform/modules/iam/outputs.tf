output "eks_cluster_role_arn" {
  value = aws_iam_role.eks_cluster.arn
}

output "eks_node_role_arn" {
  value = aws_iam_role.eks_node.arn
}

output "jenkins_role_arn" {
  value = aws_iam_role.jenkins.arn
}

output "cloudwatch_role_arn" {
  value = aws_iam_role.cloudwatch.arn
}

output "jenkins_instance_profile" {
  value = aws_iam_instance_profile.jenkins.name
}

output "eks_node_role_name" {
  value = aws_iam_role.eks_node.name
}