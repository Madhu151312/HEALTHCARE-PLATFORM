variable "project_name" {
  type = string
}

variable "environment" {
  type = string
}

variable "deletion_window_in_days" {
  type    = number
  default = 30
}

variable "enable_key_rotation" {
  type    = bool
  default = true
}