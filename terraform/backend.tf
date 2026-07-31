terraform {
  backend "s3" {
    bucket         = "healthcare-tf-state-madhu-797111435113"
    key            = "terraform.tfstate"
    region         = "ap-south-1"
    dynamodb_table = "terraform-lock"
    encrypt        = true
  }
}
