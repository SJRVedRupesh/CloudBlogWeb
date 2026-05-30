# Cloud-Native Blog Web Application Architecture

Developer
    │
    ▼
GitHub Repository
    │
    ▼
Docker Containerization
    │
    ▼
AWS Cloud Infrastructure
    │
 ┌──┴─────────────────────────────────────────────┐
 │                                                 │
 ▼                                                 ▼
Amazon VPC                                  Amazon RDS PostgreSQL
 │                                                 ▲
 ▼                                                 │
Public Subnets                                     │
 │                                                 │
 ▼                                                 │
Application Load Balancer (ALB)                    │
 │                                                 │
 ▼                                                 │
Target Group                                       │
 │                                                 │
 ▼                                                 │
Amazon EC2 Instance(s)                             │
 │                                                 │
 ▼                                                 │
Docker Containers                                  │
 ├── React Frontend                                │
 └── Node.js Backend ──────────────────────────────┘
 │
 ▼
End Users

->Future Production Architecture 
Developer
    │
    ▼
GitHub Repository
    │
    ▼
GitHub Actions (CI/CD)
    │
    ▼
Amazon ECR
    │
    ▼
Auto Scaling Group (ASG)
    │
    ▼
Application Load Balancer
    │
    ▼
Multiple EC2 Instances
    │
    ▼
Docker Containers
    │
    ▼
Amazon RDS PostgreSQL
    │
    ▼
Automated Backups

Monitoring → Amazon CloudWatch
Secrets → AWS Secrets Manager
Frontend CDN → Amazon S3 + CloudFront
Infrastructure → Terraform
Security → AWS Certificate Manager (HTTPS)
```
```
