terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = "6.12.0"
  }

  backend "remote" {}
}