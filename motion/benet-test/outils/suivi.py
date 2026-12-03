# Étape 1 : suivi de chaque image du passage (17,97 → 30,9 s) vers le cadrage de référence (1,0 s).
# python outils/suivi.py media/frames suivi.npz   (opencv-python-headless)
import cv2, numpy as np, sys
fr, outp = sys.argv[1], sys.argv[2]; REF, A, B = 31, 540, 928
sift = cv2.SIFT_create(8000); bf = cv2.BFMatcher()
ld = lambda i: cv2.imread(f'{fr}/{i:04d}.jpg')
def nomask(im): v = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)[..., 2]; return ((v > 120) * 255).astype(np.uint8)
def feats(im): return sift.detectAndCompute(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), nomask(im))
def homog(k1, d1, k2, d2, ratio=.72):
    if d1 is None or len(k1) < 12: return None, 0
    m = bf.knnMatch(d1, d2, k=2); g = [x for x, y in m if x.distance < ratio * y.distance]
    if len(g) < 12: return None, 0
    H, mk = cv2.findHomography(np.float32([k1[x.queryIdx].pt for x in g]), np.float32([k2[x.trainIdx].pt for x in g]), cv2.RANSAC, 3.0)
    return H, (int(mk.sum()) if H is not None else 0)
kr, dr = feats(ld(REF)); prev = None; Hs = {}; Q = {}
for i in range(A, B + 1):
    im = ld(i); k, d = feats(im); H, n = homog(k, d, kr, dr); q = n
    if (H is None or n < 40) and prev is not None:
        kp, dp, Hp = prev; Hst, n2 = homog(k, d, kp, dp, .8)
        H = Hp @ Hst if (Hst is not None and n2 >= 15) else Hp; q = -n2
    Hs[i] = H / H[2, 2]; Q[i] = q; prev = (k, d, Hs[i])
np.savez(outp, ids=np.array(sorted(Hs)), H=np.stack([Hs[i] for i in sorted(Hs)]), q=np.array([Q[i] for i in sorted(Hs)]))
print('ok', len(Hs), 'images ; directes', sum(1 for v in Q.values() if v >= 40), '; enchaînées', sum(1 for v in Q.values() if v < 40))
