#!/usr/bin/env bash
# Copies the settings the running FCTRIPS apps use now into shared files for a
# new release. PM2 settings win over the .env file, as they do in the running
# app. Changes nothing in the old folders. Prints names, never values.
#   bash keep-settings.sh <PM2 name of the API> <PM2 name of the website> <shared folder>
set -euo pipefail
[ $# -eq 3 ] || { echo "Usage: keep-settings.sh API_NAME WEBSITE_NAME SHARED_FOLDER"; exit 1; }
umask 077
mkdir -p "$3"

keep() { # PM2 name, new file, then the names of the settings
  local name=$1 file=$2 pid folder key line from
  shift 2
  pid=$(pm2 pid "$name" | tail -1)
  [ "${pid:-0}" -gt 0 ] || { echo "$name is not running in PM2. Nothing written for it."; exit 1; }
  [ ! -e "$file" ] || { echo "$file is already there. Left as it is."; return; }
  folder=$(readlink "/proc/$pid/cwd")
  echo "$name ($folder)"
  {
    echo "ENV=production"
    for key in "$@"; do
      from=PM2
      line=$(tr '\0' '\n' <"/proc/$pid/environ" | grep -m1 "^$key=" || true)
      if [ -z "$line" ]; then
        from=.env
        line=$(tr -d '\r' <"$folder/.env" | grep "^$key=" | tail -1 || true)
      fi
      if [ -n "$line" ]; then
        echo "$line"
        if [ "$line" = "$key=" ]; then from="$from, empty"; fi
        echo "    $key: from $from" >&2
      else
        echo "    $key: NOT SET" >&2
      fi
    done
  } >"$file.new"
  mv "$file.new" "$file"
}

keep "$1" "$3/api.env" PORT SERVER_URL FRONTEND_URL DATABASE_URL REDIS_HOST \
  REDIS_PORT REDIS_PASSWORD REDIS_DB ACCESS_TOKEN_SECRET ACCESS_TOKEN_EXPIRY \
  REFRESH_TOKEN_SECRET REFRESH_TOKEN_EXPIRY USER_EMAIL APP_PASSWORD
keep "$2" "$3/website.env" PORT HOST API_HOST NEXT_PUBLIC_GTM_ID
echo "Written: $3/api.env and $3/website.env"
