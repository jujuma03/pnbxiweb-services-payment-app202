module "main" {
  source = "git@bitbucket.org:banbifperu/terraform-template-s3-microfrontend?ref=0.0.3"
  bucket_name   = var.bucket_name
  folder_paths  = var.folder_paths
}