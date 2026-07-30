resource "aws_elasticache_replication_group" "healthcare_redis" {
  replication_group_id = "${var.project_name}-${var.environment}-redis"
  description          = "Healthcare Redis"
  engine               = "redis"
  engine_version       = "7.1"
  node_type            = "cache.t4g.small"
  num_cache_clusters   = 2
  port                 = 6379
  subnet_group_name    = aws_elasticache_subnet_group.healthcare_redis_subnet_group.name
  security_group_ids = [
    aws_security_group.healthcare_redis_sg.id
  ]
  automatic_failover_enabled = true
  multi_az_enabled           = true
  at_rest_encryption_enabled = true
  transit_encryption_enabled = true
  auth_token                 = var.redis_auth_token
  tags                       = local.common_tags
}