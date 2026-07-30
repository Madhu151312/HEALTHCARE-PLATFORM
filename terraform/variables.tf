variable "aws_region" {
  default = "ap-south-1"
}

variable "environment" {
  default = "dev"
}

variable "project_name" {
  default = "healthcare"
}

variable "vpc_cidr" {
  default = "10.0.0.0/16"
}

variable "db_username" {
  type = string
}

variable "db_password" {
  type      = string
  sensitive = true
}

variable "redis_auth_token" {
  type      = string
  sensitive = true
}

variable "domain_name" {
  type = string
}

variable "domain_name" {
  type = string
}

variable "jwt_secret" {
  sensitive = true
}

variable "redis_password" {
  sensitive = true
}