output "jenkins_sg" {
  value = aws_security_group.jenkins.id
}
output "eks_node_sg" {
  value = aws_security_group.eks_nodes.id
}
output "postgres_sg" {
  value = aws_security_group.postgres.id
}
output "alb_sg" {
  value = aws_security_group.alb.id
}