output "repository_urls" {
  value = {
    for repository_name, repository in aws_ecr_repository.healthcare_repository :
    repository_name => repository.repository_url
  }
}