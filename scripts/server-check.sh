#!/usr/bin/env bash
# Shows how the live server runs FCTRIPS. Reads only: it changes nothing, and it
# prints the names of settings, never their values.
# Run as the user that owns the PM2 processes:  bash server-check.sh
PORTS="4100 4101"

command -v ss >/dev/null || { echo "The ss command is missing. Install iproute2."; exit 1; }
title() { printf '\n== %s\n' "$1"; }

title "Server"
grep PRETTY_NAME /etc/os-release | cut -d'"' -f2
echo "User: $(whoami)   CPUs: $(nproc)"
free -h | head -3
df -h "$HOME" | tail -1

title "Tools"
for tool in node npm pnpm pm2 nginx mongod mongosh mongodump redis-server rsync; do
  path=$(command -v "$tool" || ls /usr/sbin/"$tool" 2>/dev/null)
  case "$tool" in
    nginx) version=$([ -n "$path" ] && "$path" -v 2>&1) ;;
    *) version=$([ -n "$path" ] && "$path" --version 2>/dev/null | head -1) ;;
  esac
  echo "$tool: ${path:-NOT FOUND} ${version}"
done
[ -d "$HOME/.nvm" ] && echo "nvm: yes, versions: $(ls "$HOME/.nvm/versions/node" 2>/dev/null | tr '\n' ' ')"

title "PM2 processes (all sites)"
pm2 jlist 2>/dev/null | node -e '
let text = "";
process.stdin.on("data", (part) => (text += part)).on("end", () => {
  const start = text.indexOf("[{");
  if (start < 0) return console.log("none for this user");
  for (const { name, pid, pm2_env: env } of JSON.parse(text.slice(start))) {
    console.log(`${name} | pid ${pid} | ${env.status} | ${env.exec_mode} | node ${env.node_version}`);
    console.log(`    folder: ${env.pm_cwd}`);
    console.log(`    runs:   ${env.pm_exec_path} ${[].concat(env.args || []).join(" ")}`);
  }
});'

title "Who holds the FCTRIPS ports"
for port in $PORTS; do
  pid=$(ss -ltnpH "sport = :$port" 2>/dev/null | grep -o 'pid=[0-9]*' | head -1 | cut -d= -f2)
  if [ -n "$pid" ]; then
    echo "$port: pid $pid, folder $(readlink "/proc/$pid/cwd"), parent $(ps -o ppid= -p "$pid" | tr -d ' ')"
  elif ss -ltnH "sport = :$port" | grep -q .; then
    echo "$port: in use by another user's process. Run: sudo ss -ltnp 'sport = :$port'"
  else
    echo "$port: free"
  fi
done

title "Settings files near those apps (names only)"
for port in $PORTS; do
  pid=$(ss -ltnpH "sport = :$port" 2>/dev/null | grep -o 'pid=[0-9]*' | head -1 | cut -d= -f2)
  [ -n "$pid" ] || continue
  folder=$(readlink "/proc/$pid/cwd")
  ls "$folder"/.env* 2>/dev/null
  for file in "$folder"/.env*; do
    [ -f "$file" ] && echo "    $(basename "$file"): $(grep -oE '^[A-Z_]+=' "$file" | tr -d '=' | tr '\n' ' ')"
  done
done

title "Nginx sites that name FCTRIPS"
grep -lsR "fctrips.com" /etc/nginx/sites-enabled /etc/nginx/conf.d
grep -shrE "server_name|proxy_pass|expires|Cache-Control" $(grep -lsR "fctrips.com" /etc/nginx/sites-enabled /etc/nginx/conf.d) /dev/null

title "Database and Redis"
ss -ltnH 'sport = :27017 or sport = :6379' | awk '{print $4}'
redis-cli info server 2>/dev/null | grep redis_version || echo "redis-cli: no answer without a password (that is fine)"
