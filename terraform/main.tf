# ============================================================
# Terraform Configuration for Cloud-Native Blog Web Application
# Infrastructure as Code (IaC) - AWS Deployment
# ============================================================

# ----------------------------------------------------------
# Provider Configuration
# ----------------------------------------------------------
provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "Terraform"
    }
  }
}

# ----------------------------------------------------------
# VPC - Virtual Private Cloud
# ----------------------------------------------------------
resource "aws_vpc" "blog_vpc" {
  cidr_block           = var.vpc_cidr
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name = "${var.project_name}-vpc"
  }
}

# ----------------------------------------------------------
# Internet Gateway
# ----------------------------------------------------------
resource "aws_internet_gateway" "blog_igw" {
  vpc_id = aws_vpc.blog_vpc.id

  tags = {
    Name = "${var.project_name}-igw"
  }
}

# ----------------------------------------------------------
# Public Subnet 1
# ----------------------------------------------------------
resource "aws_subnet" "public_subnet_1" {
  vpc_id                  = aws_vpc.blog_vpc.id
  cidr_block              = var.public_subnet_1_cidr
  availability_zone       = var.availability_zone_1
  map_public_ip_on_launch = true

  tags = {
    Name = "${var.project_name}-public-subnet-1"
  }
}

# ----------------------------------------------------------
# Public Subnet 2
# ----------------------------------------------------------
resource "aws_subnet" "public_subnet_2" {
  vpc_id                  = aws_vpc.blog_vpc.id
  cidr_block              = var.public_subnet_2_cidr
  availability_zone       = var.availability_zone_2
  map_public_ip_on_launch = true

  tags = {
    Name = "${var.project_name}-public-subnet-2"
  }
}

# ----------------------------------------------------------
# Route Table
# ----------------------------------------------------------
resource "aws_route_table" "public_rt" {
  vpc_id = aws_vpc.blog_vpc.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.blog_igw.id
  }

  tags = {
    Name = "${var.project_name}-public-rt"
  }
}

# ----------------------------------------------------------
# Route Table Association - Subnet 1
# ----------------------------------------------------------
resource "aws_route_table_association" "public_rt_assoc_1" {
  subnet_id      = aws_subnet.public_subnet_1.id
  route_table_id = aws_route_table.public_rt.id
}

# ----------------------------------------------------------
# Route Table Association - Subnet 2
# ----------------------------------------------------------
resource "aws_route_table_association" "public_rt_assoc_2" {
  subnet_id      = aws_subnet.public_subnet_2.id
  route_table_id = aws_route_table.public_rt.id
}

# ----------------------------------------------------------
# Security Group - ALB (Application Load Balancer)
# ----------------------------------------------------------
resource "aws_security_group" "alb_sg" {
  name        = "${var.project_name}-alb-sg"
  description = "Security group for Application Load Balancer"
  vpc_id      = aws_vpc.blog_vpc.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${var.project_name}-alb-sg"
  }
}

# ----------------------------------------------------------
# Security Group - EC2 Instances
# ----------------------------------------------------------
resource "aws_security_group" "ec2_sg" {
  name        = "${var.project_name}-ec2-sg"
  description = "Security group for EC2 instances"
  vpc_id      = aws_vpc.blog_vpc.id

  ingress {
    from_port       = 5000
    to_port         = 5000
    protocol        = "tcp"
    security_groups = [aws_security_group.alb_sg.id]
  }

  ingress {
    from_port       = 5173
    to_port         = 5173
    protocol        = "tcp"
    security_groups = [aws_security_group.alb_sg.id]
  }

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${var.project_name}-ec2-sg"
  }
}

# ----------------------------------------------------------
# Security Group - RDS PostgreSQL
# ----------------------------------------------------------
resource "aws_security_group" "rds_sg" {
  name        = "${var.project_name}-rds-sg"
  description = "Security group for RDS PostgreSQL"
  vpc_id      = aws_vpc.blog_vpc.id

  ingress {
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    security_groups = [aws_security_group.ec2_sg.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${var.project_name}-rds-sg"
  }
}

# ----------------------------------------------------------
# Amazon RDS - PostgreSQL Database
# ----------------------------------------------------------
resource "aws_db_subnet_group" "blog_db_subnet_group" {
  name       = "${var.project_name}-db-subnet-group"
  subnet_ids = [aws_subnet.public_subnet_1.id, aws_subnet.public_subnet_2.id]

  tags = {
    Name = "${var.project_name}-db-subnet-group"
  }
}

resource "aws_db_instance" "blog_rds" {
  identifier             = "${var.project_name}-postgres-db"
  allocated_storage      = 20
  storage_type           = "gp2"
  engine                 = "postgres"
  engine_version         = "15.7"
  instance_class         = var.db_instance_class
  db_name                = var.db_name
  username               = var.db_username
  password               = var.db_password
  port                   = 5432

  vpc_security_group_ids = [aws_security_group.rds_sg.id]
  db_subnet_group_name   = aws_db_subnet_group.blog_db_subnet_group.name

  multi_az               = false
  publicly_accessible    = true
  skip_final_snapshot    = true
  storage_encrypted      = true

  backup_retention_period = 7
  backup_window           = "03:00-06:00"
  maintenance_window      = "Mon:00:00-Mon:03:00"

  tags = {
    Name = "${var.project_name}-rds-postgres"
  }
}

# ----------------------------------------------------------
# IAM Role for EC2 (SSM + EC2 Instance Profile)
# ----------------------------------------------------------
resource "aws_iam_role" "ec2_role" {
  name = "${var.project_name}-ec2-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "ec2.amazonaws.com"
        }
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "ec2_ssm" {
  role       = aws_iam_role.ec2_role.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore"
}

resource "aws_iam_instance_profile" "ec2_profile" {
  name = "${var.project_name}-ec2-profile"
  role = aws_iam_role.ec2_role.name
}

# ----------------------------------------------------------
# Launch Template for Auto Scaling Group
# ----------------------------------------------------------
resource "aws_launch_template" "blog_lt" {
  name          = "${var.project_name}-launch-template"
  image_id      = var.ami_id
  instance_type = var.instance_type
  key_name      = var.key_name

  iam_instance_profile {
    name = aws_iam_instance_profile.ec2_profile.name
  }

  network_interfaces {
    associate_public_ip_address = true
    security_groups             = [aws_security_group.ec2_sg.id]
  }

  user_data = base64encode(<<-EOT
    #!/bin/bash
    yum update -y
    yum install -y docker
    systemctl start docker
    systemctl enable docker
    usermod -aG docker ec2-user

    # Install Docker Compose
    curl -L https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m) -o /usr/local/bin/docker-compose
    chmod +x /usr/local/bin/docker-compose

    # Install Git
    yum install -y git

    # Clone the application repository
    cd /home/ec2-user
    git clone https://github.com/rupesh-2023/BlogWebApp.git
    cd BlogWebApp

    # Run Docker Compose
    /usr/local/bin/docker-compose up -d
  EOT
  )

  tags = {
    Name = "${var.project_name}-launch-template"
  }
}

# ----------------------------------------------------------
# Target Group
# ----------------------------------------------------------
resource "aws_lb_target_group" "blog_tg" {
  name     = "${var.project_name}-tg"
  port     = 5173
  protocol = "HTTP"
  vpc_id   = aws_vpc.blog_vpc.id

  health_check {
    enabled             = true
    path                = "/"
    port                = "5173"
    protocol            = "HTTP"
    healthy_threshold   = 2
    unhealthy_threshold = 2
    timeout             = 5
    interval            = 30
    matcher             = "200"
  }

  tags = {
    Name = "${var.project_name}-target-group"
  }
}

# ----------------------------------------------------------
# Application Load Balancer (ALB)
# ----------------------------------------------------------
resource "aws_lb" "blog_alb" {
  name               = "${var.project_name}-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb_sg.id]
  subnets            = [aws_subnet.public_subnet_1.id, aws_subnet.public_subnet_2.id]

  tags = {
    Name = "${var.project_name}-alb"
  }
}

# ----------------------------------------------------------
# ALB Listener
# ----------------------------------------------------------
resource "aws_lb_listener" "http_listener" {
  load_balancer_arn = aws_lb.blog_alb.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.blog_tg.arn
  }
}

# ----------------------------------------------------------
# Auto Scaling Group (ASG)
# ----------------------------------------------------------
resource "aws_autoscaling_group" "blog_asg" {
  name                = "${var.project_name}-asg"
  desired_capacity    = var.asg_desired_capacity
  max_size            = var.asg_max_size
  min_size            = var.asg_min_size
  target_group_arns   = [aws_lb_target_group.blog_tg.arn]
  vpc_zone_identifier = [aws_subnet.public_subnet_1.id, aws_subnet.public_subnet_2.id]
  health_check_type   = "ELB"

  launch_template {
    id      = aws_launch_template.blog_lt.id
    version = "$Latest"
  }

  tags = [
    {
      key                 = "Name"
      value               = "${var.project_name}-asg-instance"
      propagate_at_launch = true
    }
  ]
}

# ----------------------------------------------------------
# Auto Scaling Policy - Target Tracking (CPU)
# ----------------------------------------------------------
resource "aws_autoscaling_policy" "blog_cpu_policy" {
  name                   = "${var.project_name}-cpu-target-tracking"
  policy_type            = "TargetTrackingScaling"
  autoscaling_group_name = aws_autoscaling_group.blog_asg.name

  target_tracking_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ASGAverageCPUUtilization"
    }
    target_value = 70.0
  }
}
