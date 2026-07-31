resource "aws_iam_role_policy_attachment" "ssm_core" {
  role       = var.eks_node_role_name
  policy_arn = "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore"
}