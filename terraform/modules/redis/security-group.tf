resource "aws_security_group" "healthcare_redis_sg" {
  name   = "${var.project_name}-${var.environment}-redis-sg"
  vpc_id = var.vpc_id
  ingress {
    from_port = 6379
    to_port   = 6379
    protocol  = "tcp"
    cidr_blocks = [
      "10.0.0.0/16"
    ]
  }
  egress {
    from_port = 0
    to_port   = 0
    protocol  = "-1"
    cidr_blocks = [
      "0.0.0.0/0"
    ]
  }
  tags = local.common_tags
}