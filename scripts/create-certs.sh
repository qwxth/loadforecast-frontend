#!/usr/bin/env bash
set -euo pipefail

address=${1:-127.0.0.1}
if ! node -e 'if (require("node:net").isIP(process.argv[1]) !== 4) process.exit(1)' "$address"; then
  echo 'Укажите IPv4 ноутбука в локальной сети.' >&2
  exit 2
fi

umask 077
mkdir -p certs
if [[ ! -e certs/root.key && ! -e certs/root.crt ]]; then
  openssl req -x509 -newkey rsa:3072 -nodes -days 365 -subj '/CN=LoadForecast Lab Local CA' \
    -addext 'basicConstraints=critical,CA:TRUE' -addext 'keyUsage=critical,keyCertSign,cRLSign' \
    -keyout certs/root.key -out certs/root.crt
fi
if [[ ! -f certs/root.key || ! -f certs/root.crt ]]; then
  echo 'Для подписи нужны оба файла существующего локального CA.' >&2
  exit 2
fi
ext=$(mktemp)
trap 'rm -f -- "$ext"' EXIT
printf 'basicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature,keyEncipherment\nextendedKeyUsage=serverAuth\nsubjectAltName=DNS:localhost,IP:%s,IP:127.0.0.1\n' "$address" > "$ext"
openssl req -new -newkey rsa:2048 -nodes -subj "/CN=$address" -keyout certs/lan.key -out certs/lan.csr
openssl x509 -req -in certs/lan.csr -CA certs/root.crt -CAkey certs/root.key -CAcreateserial \
    -days 90 -extfile "$ext" -out certs/lan.crt
openssl verify -CAfile certs/root.crt -verify_ip "$address" certs/lan.crt
printf 'HTTPS: https://%s:8443\n' "$address"
