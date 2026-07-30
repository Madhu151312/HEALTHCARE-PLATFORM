terraform {
  backend "s3" {
    bucket         = "healthcare-tf-state-madhu-797111435113"
    key            = "terraform.tfstate"
    region         = "ap-south-1"
    dynamodb_table = "terraform-lock"
    encrypt        = true
  }
}

terraform {
  backend "s3" {
    bucket         = "healthcare-dev-terraform-state"
    key            = "platform/terraform.tfstate"
    region         = "ap-south-1"
    dynamodb_table = "healthcare-dev-terraform-lock"
    encrypt        = true
  }
}