output "sns_topic_arn" {
  value = aws_sns_topic.healthcare_alerts.arn
}

output "log_groups" {
  value = {
    for name, log_group in aws_cloudwatch_log_group.healthcare_log_group :
    name => log_group.name
  }
}