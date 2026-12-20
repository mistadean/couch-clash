import cv2, numpy as np
im=cv2.imread('world2560.png'); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int)
H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]   # H 0-180
stone=(V>185)&(S<110)&(H>=8)&(H<=30)
border=(H>=8)&(H<=22)&(S>=90)&(S<=200)&(V>=120)&(V<=220)
for name,m in [('stone',stone),('border',border)]:
    cv2.imwrite(name+'.png',(m*255).astype(np.uint8))
mix=im.copy(); mix[stone]=(255,0,255); mix[border&~stone]=(0,255,255)
cv2.imwrite('mix.jpg',cv2.resize(mix,(1600,900)))
cv2.imwrite('mixcrop.jpg',mix[250:700,600:1300])
