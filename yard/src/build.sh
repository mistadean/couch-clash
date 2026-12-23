# npm i three@0.180.0 peerjs@1.5.5 qrcode-generator@1.4.4 esbuild, then run from the folder holding node_modules
npx esbuild couch-clash/yard/src/boot.js --bundle --minify --target=chrome69 --supported:destructuring=true --outfile=couch-clash/yard/yard.js --log-level=warning
