# ============================================================
# Outputs for Cloud-Native Blog Web Application Infrastructure
# ============================================================

# VPC
output "vpc_id" {
  description = "ID of the created VPC"
  value       = aws_vpc.blog_vpc.id
}

# Subnets
output "public_subnet_1_id" {
  description = "ID of Public Subnet 1"
  value       = aws_subnet.public_subnet_1.id
}

output "public_subnet_2_id" {
  description = "ID of Public Subnet 2"
  value       = aws_subnet.public_subnet_2.id
}

# Internet Gateway
output "internet_gateway_id" {
  description = "ID of the Internet Gateway"
  value       = aws_internet_gateway.blog_igw.id
}

# Security Groups
output "alb_security_group_id" {
  description = "ID of the ALB Security Group"
  value       = aws_security_group.alb_sg.id
}

output "ec2_security_group_id" {
  description = "ID of the EC2 Security Group"
  value       = aws_security_group.ec2_sg.id
}

output "rds_security_group_id" {
  description = "ID of the RDS Security Group"
  value       = aws_security_group.rds_sg.id
}

# RDS
output "rds_endpoint" {
  description = "Endpoint of the RDS PostgreSQL instance"
  value       = aws_db_instance.blog_rds.endpoint
}

output "rds_database_name" {
  description = "Name of the RDS database"
  value       = aws_db_instance.blog_rds.db_name
}

# ALB
output "alb_dns_name" {
  description = "DNS name of the Application Load Balancer"
  value       = aws_lb.blog_alb.dns_name
}

output "alb_zone_id" {
  description = "Zone ID of the Application Load Balancer"
  value       = aws_lb.blog_alb.zone_id
}

# Target Group
output "target_group_arn" {
  description = "ARN of the Target Group"
  value       = aws_lb_target_group.blog_tg.arn
}

# Launch Template
output "launch_template_id" {
  description = "ID of the Launch Template"
  value       = aws_launch_template.blog_lt.id
}

# Auto Scaling Group
output "autoscaling_group_name" {
  description = "Name of the Auto Scaling Group"
  value       = aws_autoscaling_group.blog_asg.name
}
