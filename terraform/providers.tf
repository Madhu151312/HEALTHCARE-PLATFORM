provider "aws" {
  region = var.aws_region

  default_tags {

    tags = {

      Project = "Healthcare"

      Environment = var.environment

      Owner = "DevOps"

      ManagedBy = "Terraform"

    }

  }

}