#!/bin/bash
# Dựng sẵn CSS Tailwind cho các game dùng Tailwind (thay bản chạy trong trình duyệt: nặng TV, mất mạng là vỡ giao diện).
# Sửa class trong game xong thì chạy lại: bash tools/dung_tailwind.sh
cd "$(dirname "$0")/.."; echo '@tailwind base;@tailwind components;@tailwind utilities;' > /tmp/tw-vao.css
for g in fun-for-flyers dao-kho-bau-toan-hoc hoi-lang-ca-dao rung-chuong-vang; do
  npx --yes tailwindcss@3.4.17 -i /tmp/tw-vao.css -o games/$g/tailwind.css --content "games/$g/*.html,games/$g/*.js" --minify 2>/dev/null
  # TV LG đời cũ (Chrome 68) không hiểu "inset": viết thêm bản đầy đủ
  sed -i -E 's/([{;])inset:([^;}]+)/\1top:\2;right:\2;bottom:\2;left:\2/g' games/$g/tailwind.css
  echo "$g $(wc -c < games/$g/tailwind.css)"
done
