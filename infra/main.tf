terraform {
    backend "gcs" {
      bucket = "marche-terraform"
      prefix = "tabloid-automation-web"
    }

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = ">= 4.34.0"
    }
  }
}

provider google {
  region  = "us-central1"
  project = "marche-engenharia"
  impersonate_service_account = "tabloid@809550202314.iam.gserviceaccount.com"
}

resource "google_artifact_registry_repository" "tabloid_web" {
  location      = "us-central1"
  repository_id = local.name
  description   = "repository to tabloid-automation-web"
  format        = "DOCKER"

  cleanup_policies {
    id     = "delete"
    action = "DELETE"

    condition {
      older_than = "1d"
    }
  }

  cleanup_policies {
    id     = "keep-minimum-versions"
    action = "KEEP"
    most_recent_versions {
      keep_count            = 2
    }
  }
}

resource "null_resource" "build_and_push" {
  triggers = {
    always = timestamp()
  }

  provisioner "local-exec" {
    command = <<EOT
      cd ../
      gcloud auth configure-docker us-central1-docker.pkg.dev --quiet
      docker build -t ${local.name}:${local.tag} .
      docker tag ${local.name}:${local.tag} ${local.base_artifact_url}/${google_artifact_registry_repository.tabloid_web.name}/${local.name}:${local.tag}
      docker push ${local.base_artifact_url}/${google_artifact_registry_repository.tabloid_web.name}/${local.name}:${local.tag}
    EOT
  }
}

resource "google_cloud_run_v2_service" "tabloid_web" {
  name     = local.name
  location = "us-central1"
  ingress             = terraform.workspace == "prod" ? "INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER" : "INGRESS_TRAFFIC_ALL"
  deletion_protection = false

  template {
    containers {
      image = "${local.base_artifact_url}/${google_artifact_registry_repository.tabloid_web.name}/${local.name}:${local.tag}"
      ports {
        container_port = 3000
      }
    }

    vpc_access {
      connector = "projects/marche-engenharia/locations/us-central1/connectors/vpc-connector-engenharia"
      egress    = "ALL_TRAFFIC"
    }
  }

  depends_on = [null_resource.build_and_push]
}

resource "google_cloud_run_service_iam_binding" "binding" {
  location = google_cloud_run_v2_service.tabloid_web.location
  service  = google_cloud_run_v2_service.tabloid_web.name
  role     = "roles/run.invoker"
  members = ["allUsers"]
}
