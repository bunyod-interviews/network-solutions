#!/usr/bin/env bash
set -euo pipefail

# shellcheck source=/dev/null
source "$(dirname "$0")/_lib.sh"
uvicorn app.main:app --reload --port 8000 --reload-exclude tests
