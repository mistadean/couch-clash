#!/bin/sh
# Joins the parts into ../index.html. No tools needed beyond Python 3.
cd "$(dirname "$0")" && python3 -c "
j=''.join(open(f).read()+'\n' for f in ['rules.js','paint.js','net.js','tv.js','phone.js'])
open('../index.html','w').write(open('page.html').read().replace('/*GAME*/',j))"
