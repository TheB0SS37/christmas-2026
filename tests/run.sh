#!/usr/bin/env bash
# Runs the tests in Docker, so Node and the browsers don't need installing.
# Add anything you'd pass to Playwright, for example: tests/run.sh -g treats
set -euo pipefail
cd "$(dirname "$0")/.."
tar c --exclude=node_modules --exclude=test-results index.html ./*.js ./*.css assets tests |
  docker run --rm -i --ipc=host -e HTTP_PROXY -e HTTPS_PROXY ${NODE_TLS_REJECT_UNAUTHORIZED:+-e NODE_TLS_REJECT_UNAUTHORIZED} \
    mcr.microsoft.com/playwright:v1.49.1-noble \
    bash -c 'mkdir /site && cd /site && tar x && cd tests && npm ci --silent && npx playwright test "$@"' -- "$@"
