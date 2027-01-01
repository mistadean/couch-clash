#!/bin/sh
# Joins the parts into ../index.html and stamps the build number. No tools needed beyond Python 3.
cd "$(dirname "$0")" && python3 -c "
import hashlib
j=''.join(open(f).read()+'\n' for f in ['bank.js','narrators.js','missing.js','cast.js','looks.js','shared.js','tv.js','phone.js'])
h=open('page.html').read().replace('/*GAME*/',j)
v=hashlib.sha256(h.encode()).hexdigest()[:8]
open('../index.html','w').write(h.replace('@VER@',v))
open('../version.txt','w').write(v)"
