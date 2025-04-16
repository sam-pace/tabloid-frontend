resource "random_id" "image" {
  keepers = {
    tag = timestamp()
  }

  byte_length = 8
}

locals {
  tag = random_id.image.hex
  image_name = "tabloid-automation-web"
  base_artifact_url = "us-central1-docker.pkg.dev/marche-engenharia"
  environment = terraform.workspace
  name = "tabloid-automation-web-${terraform.workspace}"
  static_ip_address = terraform.workspace == "prod" ? var.static_ip_address_prod : var.static_ip_address_stg
  ssl_cert_name = "tabloid-automation-web-${terraform.workspace}"
}
