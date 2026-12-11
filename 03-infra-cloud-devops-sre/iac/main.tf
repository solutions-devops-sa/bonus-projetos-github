# ============================================================================
# AMBIENTE BASE MODULAR (IaC) — TRILHA 03
# Documentação oficial: https://developer.hashicorp.com/terraform/docs
# ============================================================================
# Este arquivo é um esqueleto proposital. Você pode completá-lo usando:
#   - Opção A (100% gratuita e local): provider `kreuzwerker/docker`
#   - Opção B (nuvem em camada gratuita): AWS / GCP / Azure com budget alert ativo
# ============================================================================

terraform {
  required_version = ">= 1.6.0"

  # TODO 1: Declare o bloco `required_providers` com versão fixada (ex.: "~> ...").
}

# TODO 2: Configure o bloco `provider` sem credenciais fixas no código
# (use variáveis de ambiente / OIDC / CLI profile conforme a documentação oficial).

# TODO 3: Defina os recursos base do laboratório:
# - Rede isolada ou regra de firewall/security group permitindo APENAS a porta necessária
# - Papel/política de menor privilégio (se usar nuvem)
# - Tags/labels obrigatórias para controle de custos
# - Output com o endpoint de health check para validação automatizada
