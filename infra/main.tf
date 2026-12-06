# Intentionally misconfigured demo infrastructure. Do not apply.
resource "azurerm_storage_account" "demo" {
  name                      = "bartdemostorage"
  resource_group_name       = "demo-rg"
  location                  = "uksouth"
  account_tier              = "Standard"
  account_replication_type  = "LRS"
  enable_https_traffic_only = false
  allow_blob_public_access  = true
  min_tls_version           = "TLS1_0"
}
