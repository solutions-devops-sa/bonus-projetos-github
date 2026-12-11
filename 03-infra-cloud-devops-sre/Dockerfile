# ============================================================================
# DOCKERFILE GUIADO — TRILHA 03 (DEVOPS, CLOUD & SRE)
# Documentação oficial: https://docs.docker.com/reference/dockerfile/
# ============================================================================

# TODO 1: Substitua por uma versão específica e enxuta (ex.: python:3.12-slim)
# Nunca use :latest em ambientes reais.
FROM python:SUBSTITUIR_VERSAO_FIXA

WORKDIR /app

# TODO 2: Crie um usuário não-root (ex.: appuser) conforme boas práticas oficiais
# e garanta que os arquivos copiados tenham a permissão mínima necessária.

COPY app/health_app.py ./health_app.py

# TODO 3: Defina variáveis de ambiente padrão (PORT, APP_VERSION) sem segredos.

# TODO 4: Troque para o usuário não-root com a instrução USER.

EXPOSE 8080

# TODO 5: Configure a instrução HEALTHCHECK verificando http://127.0.0.1:8080/health
# (Consulte a documentação oficial de HEALTHCHECK para --interval, --timeout e --retries).

CMD ["python", "health_app.py"]
