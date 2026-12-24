set -e
cd /home/claude/orb; P=/home/claude/cc/orb; mkdir -p $P/fonts $P/models $P/src
NODE_PATH=/home/claude/build/node_modules /home/claude/build/node_modules/.bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=$P/orb.js --log-level=warning
cp src/index.html src/style.css $P/; cp out/data.json out/geo.bin out/geo32.bin out/geo12.bin out/atlas.webp out/earth.webp out/clouds.webp $P/
cp nt/node_modules/@fontsource-variable/besley/files/besley-latin-wght-normal.woff2 $P/fonts/besley.woff2; cp nt/node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2 $P/fonts/hanken.woff2
for m in body heart hubble webb issb persev ingen lm satv cassini shuttle voyager camera amber; do cp glb/$m.glb $P/models/; done
cp src/*.js $P/src/; ls -la $P/orb.js | awk '{print $5}'; du -sh $P $P/models | cat
