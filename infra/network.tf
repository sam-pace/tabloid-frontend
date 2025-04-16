resource "google_compute_region_network_endpoint_group" "tabloid_web" {
  count           = terraform.workspace == "prod" ? 1 : 0
  name                  = "${local.name}-neg"
  network_endpoint_type = "SERVERLESS"
  region                = "us-central1"

  cloud_run {
    service = google_cloud_run_v2_service.tabloid_web.name
  }

  depends_on = [ google_cloud_run_v2_service.tabloid_web ]
}

resource "google_compute_backend_service" "tabloid_web" {
  count           = terraform.workspace == "prod" ? 1 : 0
  name                  = "${local.name}-backend"
  protocol              = "HTTPS"
  load_balancing_scheme = "EXTERNAL_MANAGED"
  enable_cdn            = false

  backend {
    group = google_compute_region_network_endpoint_group.tabloid_web[0].id
  }
}

resource "google_compute_managed_ssl_certificate" "managed_cert" {
  count = terraform.workspace == "prod" ? 1 : 0
  name  = local.name

  managed {
    domains = [local.domain_name]
  }
}

resource "google_compute_url_map" "url_map" {
  count           = terraform.workspace == "prod" ? 1 : 0
  name            = "${local.name}-url-map"
  default_service = google_compute_backend_service.tabloid_web[0].self_link
}

resource "google_compute_target_https_proxy" "https_proxy" {
  count            = terraform.workspace == "prod" ? 1 : 0
  name             = "${local.name}-https-proxy"
  url_map          = google_compute_url_map.url_map[0].self_link
  ssl_certificates = [google_compute_managed_ssl_certificate.managed_cert[0].self_link]
}

resource "google_compute_global_forwarding_rule" "https_forwarding_rule" {
  count                 = terraform.workspace == "prod" ? 1 : 0
  name                  = "${local.name}-https-rule"
  ip_address            = local.static_ip_address
  port_range            = "443"
  target                = google_compute_target_https_proxy.https_proxy[0].self_link
  load_balancing_scheme = "EXTERNAL_MANAGED"
}
