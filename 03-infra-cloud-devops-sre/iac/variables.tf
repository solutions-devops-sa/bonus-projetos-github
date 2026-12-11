# ============================================================================
# VARIÁVEIS DE INFRAESTRUTURA (IaC) — TRILHA 03
# Documentação oficial: https://developer.hashicorp.com/terraform/language/values/variables
# ============================================================================

variable "project_name" {
  description = "Nome identificador do laboratório para tags e rastreio de custo."
  type        = string
  default     = "lab-sre-ti2027"
}

variable "environment" {
  description = "Ambiente alvo (ex.: lab, dev)."
  type        = string
  default     = "lab"

  # TODO 1: Adicione um bloco `validation` garantindo que environment seja apenas "lab" ou "dev".
}

variable "allowed_cidr_block" {
  description = "Bloco CIDR permitido para acesso administrativo/teste (EVITE 0.0.0.0/0 sem justificativa)."
  type        = string

  # TODO 2: Consulte a documentação de variables no Terraform e adicione validação de formato CIDR.
}

# TODO 3: Adicione variáveis para `app_port` (number) e `common_tags` (map(string))
# garantindo rastreabilidade de dono e centro de custo.
