#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bin="$(mktemp /tmp/lithic-film.XXXXXX)"
trap 'rm -f "$bin"' EXIT
g++ -O3 -fopenmp -std=c++17 scripts/render-film.cpp -o "$bin"
OMP_NUM_THREADS="${OMP_NUM_THREADS:-4}" "$bin" | ffmpeg -hide_banner -loglevel warning -y -f rawvideo -pixel_format rgb24 -video_size 800x450 -framerate 24 -i - -c:v libx264 -preset fast -crf 25 -g 8 -keyint_min 8 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart public/lithic-film.mp4
ffmpeg -hide_banner -loglevel warning -y -i public/lithic-film.mp4 -frames:v 1 -c:v libwebp -quality 84 public/film-poster.webp
