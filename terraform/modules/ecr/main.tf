resource "aws_ecr_repository" "repos" {
  for_each = toset(var.repositories)
  name = "${var.project_name}/${each.value}"
  image_tag_mutability = "MUTABLE"
  image_scanning_configuration {
    scan_on_push = true
  }
  encryption_configuration {
    encryption_type = "AES256"
  }
  tags = {
    Project = var.project_name
  }
}

module "ecr" {

  source = "./modules/ecr"

  project_name = var.project_name

  environment = var.environment

  repositories = [

    "frontend",

    "api-gateway",

    "auth-service",

    "patient-service",

    "doctor-service",

    "appointment-service",

    "billing-service",

    "notification-service"

  ]

}

