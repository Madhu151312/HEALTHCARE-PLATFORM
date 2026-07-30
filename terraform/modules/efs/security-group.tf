resource "aws_security_group" "healthcare_efs" {
  name        = "${var.project_name}-${var.environment}-efs"
  description = "EFS Security Group"
  vpc_id      = var.vpc_id
  ingress {
    from_port = 2049
    to_port   = 2049
    protocol  = "tcp"
    security_groups = [
      var.eks_node_security_group_id
    ]
  }
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
  tags = local.common_tags
}