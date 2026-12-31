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

echo "Shutting down website server"
docker stop caddy-server
docker rm caddy-server
