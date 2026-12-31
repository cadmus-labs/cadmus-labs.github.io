#!/usr/bin/env bash

# Cadmus Labs - All Rights Reserved
#
# This source code and its associated files are the
# property of Cadmus Labs. Any unauthorized use,
# reproduction, or distribution is strictly prohibited.
#
# Website: https://cadmus-labs.github.io
#
# © 2026 Cadmus Labs. All rights reserved.

ROOT_CA_KEY="/tmp/rootCA.key"
ROOT_CA_CERT="/tmp/rootCA.crt"

SERVER_KEY="/tmp/server.key"
SERVER_CSR="/tmp/server.csr"
SERVER_CERT="/tmp/server.crt"

CADDYFILE="/tmp/Caddyfile"

CADDY_IMAGE="caddy:2.11.9-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0"

validate_inputs() {
    if [[ -z "${WEBSITE_BUILD_DIR}" ]]; then
        echo "Error: WEBSITE_BUILD_DIR is not set" >&2
        exit 1
    fi

    echo
    echo "Website build directory: ${WEBSITE_BUILD_DIR}"
    echo "Website build directory content:"
    ls -lha "${WEBSITE_BUILD_DIR}"
}

generate_tls_cert() {
    echo
    echo "Generating certs for the website server"

    # Generate Root CA
    openssl req \
        -newkey rsa:4096 \
        -x509 \
        -sha256 \
        -days 3650 \
        -nodes \
        -subj "/C=AU/ST=NSW/L=Sydney/O=cadmus-labs/OU=cadmus-labs/CN=cadmus-labs.github.io Test Root CA" \
        -keyout "${ROOT_CA_KEY}" \
        -out "${ROOT_CA_CERT}"

    # Served leaf certs
    openssl req \
        -newkey rsa:4096 \
        -sha256 -nodes \
        -subj "/C=AU/ST=NSW/L=Sydney/O=cadmus-labs/OU=cadmus-labs/CN=cadmus-labs.github.io" \
        -keyout "${SERVER_KEY}" \
        -out "${SERVER_CSR}"
    openssl x509 \
        -req \
        -in "${SERVER_CSR}" \
        -CA "${ROOT_CA_CERT}" \
        -CAkey "${ROOT_CA_KEY}" \
        -CAcreateserial \
        -days 3650 \
        -sha256 \
        -extfile <(printf 'basicConstraints=critical,CA:FALSE\nsubjectAltName=DNS:cadmus-labs.github.io') \
        -out "${SERVER_CERT}"
}

generate_caddyfile() {
    {
        echo "{"
        echo "    admin off"
        # Some GitHub runners have a proxy on 127.0.0.2:443, which makes listening on
        # all addresses fail.
        echo "    default_bind 127.0.0.1"
        echo "    auto_https off"
        echo "}"
        echo ""
        echo "cadmus-labs.github.io:443 {"
        echo "    tls /etc/caddy/server.crt /etc/caddy/server.key"
        echo "    root * /srv"
        echo "    try_files {path} {path}.html {path}/index.html"
        echo "    file_server"
        echo "    encode zstd gzip"
        # Next.js file names contain a hash of their content.
        echo "    header /_next/static/* Cache-Control \"public, max-age=31536000, immutable\""
    } >"${CADDYFILE}"

    {
        echo "    handle_errors {"
        echo "        @404 expression {err.status_code} == 404"
        echo "        rewrite @404 /404.html"
        echo "        file_server"
        echo "    }"
        echo "}"
    } >>"${CADDYFILE}"
}

start_server() {
    echo
    echo "Starting website server"
    echo "127.0.0.1 cadmus-labs.github.io" | sudo tee -a /etc/hosts
    echo
    echo
    cat /etc/hosts
    echo
    echo
    docker run -d \
        --name caddy-server \
        --network=host \
        -v "${CADDYFILE}:/etc/caddy/Caddyfile" \
        -v "${SERVER_CERT}:/etc/caddy/server.crt" \
        -v "${SERVER_KEY}:/etc/caddy/server.key" \
        -v "$(realpath "${WEBSITE_BUILD_DIR}"):/srv" \
        "${CADDY_IMAGE}"
    if ! curl --silent --show-error --fail --output /dev/null \
        --retry 10 --retry-delay 1 --retry-all-errors \
        --cacert "${ROOT_CA_CERT}" https://cadmus-labs.github.io; then
        echo "Error: The website server did not start" >&2
        docker ps --all --filter name=caddy-server >&2
        docker logs caddy-server >&2
        return 1
    fi
}

trust_tls_cert() {
    # Node.js (Cypress)
    export NODE_EXTRA_CA_CERTS="${ROOT_CA_CERT}"

    # System trust store (lychee, Chrome/Chromium)
    sudo apt install -y ca-certificates
    sudo cp "${ROOT_CA_CERT}" /usr/local/share/ca-certificates
    sudo update-ca-certificates
}

validate_inputs
generate_tls_cert
generate_caddyfile
start_server
trust_tls_cert
