# Étape 2 : accéléré ×5 stabilisé de l'essuyage (17,97 → 30,5 s) et avant/après au même cadrage.
# python outils/net.py media/frames suivi.npz media/net   (après suivi.py ; index.html utilise les 40 premières images)
import cv2, numpy as np, sys, os, shutil
fr, Zp, out = sys.argv[1], sys.argv[2], sys.argv[3]
WIN = (60, 160, 560, 1048); SPEED = 5; A, END, REF = 540, 916, 31
Z = np.load(Zp); H = {int(i): h for i, h in zip(Z['ids'], Z['H'])}
x0, y0, x1, y1 = WIN; win = np.float32([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]); dst = np.float32([[0, 0], [1080, 0], [1080, 1920], [0, 1920]])
M = cv2.getPerspectiveTransform(win, dst)
ld = lambda i: cv2.imread(f'{fr}/{i:04d}.jpg')
def covered(h):
    p = cv2.perspectiveTransform(win.reshape(-1, 1, 2), np.linalg.inv(h)).reshape(-1, 2)
    return (p[:, 0] >= 0).all() and (p[:, 0] <= 1080).all() and (p[:, 1] >= 0).all() and (p[:, 1] <= 1920).all()
def warp(i, h): return cv2.warpPerspective(ld(i), M @ h, (1080, 1920), flags=cv2.INTER_CUBIC)
shutil.rmtree(out, ignore_errors=True); os.makedirs(out + '/accelere')
n = (END - A) // SPEED + 1; last = None; used = 0
for j in range(n):
    grp = [i for i in range(A + j * SPEED, min(A + (j + 1) * SPEED, END + 1)) if i in H and covered(H[i])]
    if j == n - 1: grp = [END]
    if not grp and last is None: grp = [next(i for i in range(A, END + 1) if i in H and covered(H[i]))]
    if grp: last = np.mean([warp(i, H[i]).astype(np.float32) for i in grp], axis=0).astype(np.uint8); used += len(grp)
    cv2.imwrite(f'{out}/accelere/{j + 1:04d}.jpg', last, [cv2.IMWRITE_JPEG_QUALITY, 92])
cv2.imwrite(f'{out}/avant.jpg', cv2.warpPerspective(ld(REF), M, (1080, 1920), flags=cv2.INTER_CUBIC), [cv2.IMWRITE_JPEG_QUALITY, 92])
cv2.imwrite(f'{out}/apres.jpg', warp(END, H[END]), [cv2.IMWRITE_JPEG_QUALITY, 92])
print('images accélérées :', n, '; images sources utilisées :', used, '; durée %.2f s à 30 i/s' % (n / 30))
