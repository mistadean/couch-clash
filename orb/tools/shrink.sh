cd /home/claude/orb; mkdir -p glb; B=nt/node_modules/.bin/gltf-transform
do1(){ $B optimize dl/glb/$1.glb glb/$2.glb --compress meshopt --texture-compress webp --texture-size $3 --simplify $4 --simplify-ratio $5 --simplify-error 0.002 --instance false --palette false 2>&1 | tail -1; ls -la glb/$2.glb | awk '{print $5,$9}'; }
[ -f dl/glb/voyager.glb ] || curl -s -L -o dl/glb/voyager.glb "https://raw.githubusercontent.com/nasa/NASA-3D-Resources/master/3D%20Models/Voyager%20Probe%20%28A%29/Voyager%20Probe%20%28A%29.glb"
ls -la dl/glb/voyager.glb
for x in "hubble hubble 1024 false 1" "webbb webb 1024 false 1" "issb issb 1024 true .6" "persev persev 1024 true .45" "ingen ingen 1024 false 1" "lm lm 1024 true .7" "satv satv 1024 false 1" "cassini cassini 1024 false 1" "shuttle shuttle 1024 true .4" "voyager voyager 1024 true .6" "camera camera 1024 false 1" "watch watch 1024 true .5" "amber amber 1024 false 1"; do do1 $x; done
