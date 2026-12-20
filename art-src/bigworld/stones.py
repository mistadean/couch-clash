import cv2, numpy as np, json
im=cv2.imread('world2560.png'); hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int)
H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
m=((V>185)&(S<110)&(H>=8)&(H<=30)).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
n,lab,st,cen=cv2.connectedComponentsWithStats(m,8)
areas=st[:,4]; print('comps',n, np.percentile(areas[1:],[50,75,90,95]))
keep=[]
for i in range(1,n):
    x,y,w,h,a=st[i]
    if 120<=a<=1400 and w<=70 and h<=45 and a/(w*h)>0.55: keep.append((cen[i][0],cen[i][1],a,w,h))
print('stones',len(keep), np.median([k[2] for k in keep]), np.median([k[3] for k in keep]), np.median([k[4] for k in keep]))
vis=im.copy()
for x,y,a,w,h in keep: cv2.circle(vis,(int(x),int(y)),6,(255,0,255),-1)
cv2.imwrite('stones_vis.jpg',cv2.resize(vis,(1600,900)))
json.dump([[float(x),float(y),float(w),float(h)] for x,y,a,w,h in keep],open('stones.json','w'))
