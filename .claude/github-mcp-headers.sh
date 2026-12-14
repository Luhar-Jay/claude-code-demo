#!/bin/sh
# Emits the Authorization header for the GitHub MCP server, reading the PAT from the project .env
DIR="$(cd "$(dirname "$0")/.." && pwd)"
TOKEN="$(grep -E '^GITHUB_PERSONAL_ACCESS_TOKEN=' "$DIR/.env" | head -n1 | cut -d= -f2- | tr -d '"'"'"' \r')"
printf '{"Authorization": "Bearer %s"}\n' "$TOKEN"
