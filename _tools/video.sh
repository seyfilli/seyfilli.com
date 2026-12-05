#!/bin/bash
# enc <in> <out-base> <start> <dur> <speed> <width> [crf]
enc(){ in="$1"; out="public/media/$2"; mkdir -p "$(dirname "$out")"
  ffmpeg -v error -y -ss "$3" -t "$4" -i "$in" -an -vf "setpts=PTS/$5,scale=$6:-2:flags=lanczos,fps=30" \
    -c:v libx264 -preset slow -crf "${7:-28}" -pix_fmt yuv420p -movflags +faststart "$out.mp4"
  ffmpeg -v error -y -ss 0.5 -i "$out.mp4" -frames:v 1 -vf "scale=$6:-2" -q:v 3 "$out-poster.jpg"
  echo "$2 $(du -k "$out.mp4" | cut -f1)KB $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out.mp4")s"; }
enc "$(ls _raw/erp/v-olcu/*.webm)"    perde-erp/olcu-girisi 1.2 37 1.35 1280
enc "$(ls _raw/erp/v-siparis/*.webm)" perde-erp/urun-secimi 3.0 36 1.35 1280
enc "$(ls _raw/ikbal/home/*.webm)"    ikbal-perde/site 0.8 60 1.6 1280
enc "/c/Users/Seyfullah/Desktop/IkbalPerdeVideo/out/show.mp4" ikbal-perde/tanitim 0 29 1 540
enc "$(ls _raw/ivr/*.webm)"           pratik/ivr-site 0.8 60 1.6 1280
enc "/c/Users/Seyfullah/Desktop/Kick py/downloads/clips_1777256032/Klip_STREAMER_EMRI_sn_1252.mp4" kick/ornek-klip 4 9 1 960 30
