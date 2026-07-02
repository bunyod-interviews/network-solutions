#!/usr/bin/env bash
set -euo pipefail

# shellcheck source=/dev/null
source "$(dirname "$0")/_lib.sh"
uvicorn app.main:app --host 0.0.0.0 --port 8000
