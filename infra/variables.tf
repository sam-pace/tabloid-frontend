variable "static_ip_address_prod" {
  description = "Static IP address for production environment"
  type        = string
  default = "34.8.76.153"
}
variable "static_ip_address_stg" {
  description = "Static IP address for staging environment"
  type        = string
  default = "34.111.46.221"
}
