#!/usr/bin/env bash
set -Eeuo pipefail

APP_DIR="/opt/nichinan-time"
SERVICE_USER="nichinan-time"
SOURCE_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run this script with sudo: sudo bash deploy/update.sh" >&2
  exit 1
fi

if [[ ! -f "${APP_DIR}/package-lock.json" ]]; then
  echo "Application is not installed at ${APP_DIR}; run deploy/setup.sh first." >&2
  exit 1
fi

if [[ "${SOURCE_DIR}" != "${APP_DIR}" ]]; then
  rsync -a --delete \
    --exclude='.git/' \
    --exclude='node_modules/' \
    --exclude='dist/' \
    --exclude='.data/' \
    "${SOURCE_DIR}/" "${APP_DIR}/"
fi

chown -R root:root "${APP_DIR}"
install -d -o "${SERVICE_USER}" -g "${SERVICE_USER}" -m 0750 "${APP_DIR}/.data"
chown -R "${SERVICE_USER}:${SERVICE_USER}" "${APP_DIR}/.data"

npm ci --include=dev --prefix "${APP_DIR}"
npm run build --prefix "${APP_DIR}"
systemctl restart nichinan-time

if ! systemctl is-active --quiet nichinan-time; then
  systemctl status nichinan-time --no-pager >&2 || true
  echo "nichinan-time did not start successfully." >&2
  exit 1
fi

echo "Update complete. Service is active."
