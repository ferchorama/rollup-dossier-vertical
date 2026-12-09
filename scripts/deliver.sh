#!/usr/bin/env bash
# Delivery encode: two-pass loudnorm (-14 LUFS, -2.0 dBTP target so AAC lands under -1.5), full->TV range yuv420p, NVENC, +faststart.
# usage: deliver.sh <master.mp4> <out.mp4>
set -euo pipefail
in="$1"; out="$2"
m=$(ffmpeg -hide_banner -i "$in" -af loudnorm=I=-14:TP=-2.0:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$m" | grep "\"$1\"" | sed -E 's/.*: "?([^"]*)"?,?/\1/'; }
af="loudnorm=I=-14:TP=-2.0:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true"
ffmpeg -hide_banner -v error -y -i "$in" -af "$af" -ar 48000 \
  -vf "scale=in_range=full:out_range=tv,format=yuv420p" -c:v h264_nvenc -preset p5 -rc vbr -cq 19 -b:v 0 -profile:v high -color_range tv \
  -c:a aac -b:a 256k -movflags +faststart "$out"
echo "delivered: $out"
ffprobe -v error -show_entries format=duration:stream=codec_name,pix_fmt,color_range,width,height -of compact "$out"
ffmpeg -hide_banner -i "$out" -af loudnorm=print_format=summary -f null - 2>&1 | grep -E "Input (Integrated|True Peak)"
