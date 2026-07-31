resource "aws_cloudwatch_log_group" "healthcare_log_group" {
  for_each          = toset(local.log_groups)
  name              = "/aws/${var.project_name}/${var.environment}/${each.value}"
  retention_in_days = var.log_retention_days
  kms_key_id        = null
  tags = merge(
    local.common_tags,
    {
      Name = each.value
    }
  )
}

resource "aws_sns_topic" "healthcare_alerts" {
  name = "${var.project_name}-${var.environment}-alerts"

  tags = local.common_tags
}

resource "aws_cloudwatch_metric_alarm" "healthcare_high_cpu" {
  alarm_name          = "${var.project_name}-${var.environment}-high-cpu"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 2
  metric_name         = "CPUUtilization"
  namespace           = "AWS/EC2"
  period              = 300
  statistic           = "Average"
  threshold           = 80
  alarm_actions = [
    aws_sns_topic.healthcare_alerts.arn
  ]
}