#!/usr/bin/env bash
# Bash intentionally shares cURL transport. No eval, tracing, credentials in argv.
set -eu
exec curl "$@"
