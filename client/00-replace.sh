#!/bin/sh
for file in /usr/share/nginx/html/assets/*.js
do
sed -E \
"s@__API__@$API@g" \
< "$file" | sponge "$file"
done
