resource "aws_eks_node_group" "healthcare_system" {
  cluster_name    = aws_eks_cluster.this.name
  node_group_name = "healthcare-system"
  node_role_arn   = var.eks_node_role_arn
  subnet_ids      = var.private_subnet_ids

  scaling_config {
    desired_size = 2
    min_size     = 2
    max_size     = 3
  }

  instance_types = ["t3.medium"]
  ami_type       = "AL2023_x86_64_STANDARD"
  capacity_type  = "ON_DEMAND"

  labels = {
    workload = "system"
  }

  tags = {
    Name = "healthcare-system"
  }

  depends_on = [
    aws_eks_cluster.this
  ]
}

resource "aws_eks_node_group" "healthcare_application" {
  cluster_name    = aws_eks_cluster.this.name
  node_group_name = "healthcare-application"
  node_role_arn   = var.eks_node_role_arn
  subnet_ids      = var.private_subnet_ids

  scaling_config {
    desired_size = 3
    min_size     = 2
    max_size     = 5
  }

  instance_types = ["t3.large"]
  ami_type       = "AL2023_x86_64_STANDARD"
  capacity_type  = "ON_DEMAND"

  labels = {
    workload = "application"
  }

  tags = {
    Name = "healthcare-application"
  }

  depends_on = [
    aws_eks_cluster.this
  ]
}