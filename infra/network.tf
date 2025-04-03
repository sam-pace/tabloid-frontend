resource "google_compute_region_network_endpoint_group" "tabloid_web" {
  name                  = "${local.name}-neg"
  network_endpoint_type = "SERVERLESS"
  region                = "us-central1"

  cloud_run {
    service = google_cloud_run_v2_service.tabloid_web.name
  }

  depends_on = [ google_cloud_run_v2_service.tabloid_web ]
}

resource "google_compute_backend_service" "tabloid_web" {
  name                  = "${local.name}-backend"
  protocol              = "HTTPS"
  load_balancing_scheme = "EXTERNAL_MANAGED"
  enable_cdn            = false

  backend {
    group = google_compute_region_network_endpoint_group.tabloid_web.id
  }
}
