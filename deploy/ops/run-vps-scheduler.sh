#!/usr/bin/env bash
set -eu

# Run both jobs even if the first fails. Propagate failures to systemd.
exit_code=0
/usr/bin/php8.4 artisan orders:expire --limit=100 --skip-provider-query --no-interaction || exit_code=$?
/usr/bin/php8.4 artisan ops:monitor --no-interaction || exit_code=$?
exit "$exit_code"
