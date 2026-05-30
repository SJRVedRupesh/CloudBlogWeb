# Terraform Backend Configuration
terraform {
  required_version = ">= 1.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # Uncomment below to use S3 as remote backend for state management
  # backend "s3" {
  #   bucket = "blogwebapp-terraform-state"
  #   key    = "terraform/terraform.tfstate"
  #   region = "ap-south-1"
  # }
}
