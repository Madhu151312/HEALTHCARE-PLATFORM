resource "aws_iam_instance_profile" "jenkins" {
  name = "${local.name}-jenkins-instance-profile"
  role = aws_iam_role.jenkins.name
}