variable "project_name" {}

variable "environment" {}

variable "cluster_version" {
  default = "1.33"
}

variable "private_subnet_ids" {
  type = list(string)
}

variable "vpc_id" {}

variable "kms_key_arn" {}

variable "eks_cluster_role_arn" { type = string }

variable "eks_node_role_arn" {}