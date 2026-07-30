output "redis_endpoint" {
  value = aws_elasticache_replication_group.healthcare_redis.primary_endpoint_address
}

output "redis_port" {
  value = aws_elasticache_replication_group.healthcare_redis.port
}

output "redis_security_group_id" {
  value = aws_security_group.healthcare_redis_sg.id
}

output "redis_endpoint" {
  value = aws_elasticache_replication_group.healthcare.primary_endpoint_address
}