"""Promedios y relaciones entre medidas de 6,068 personas (ANSUR II, 2012, datos públicos del Ejército de EE. UU.).
Uso: python3 tools/cuerpos-reales.py <carpeta con los CSV públicos> > site/people.js   (necesita numpy)
Solo salen estadísticas: ninguna medida de una persona concreta."""
import csv, glob, json, sys
import numpy as np
K = dict(chest='chestcircumference', waist='waistcircumference', hips='buttockcircumference', neck='neckcircumference', thigh='thighcircumference', calf='calfcircumference', ankle='anklecircumference', biceps='bicepscircumferenceflexed', forearm='forearmcircumferenceflexed', wrist='wristcircumference', shoulders='bideltoidbreadth', belly='waistdepth', headB='headbreadth', headL='headlength', acromion='acromialheight', inseam='crotchheight', knee='kneeheightmidpatella', upper='shoulderelbowlength', lower='radialestylionlength', hand='handlength', foot='footlength')
out = {}
for s, name in (('m', 'MALE'), ('f', 'FEMALE')):
    f = [g for g in glob.glob(sys.argv[1] + '/*.csv') if f' {name} ' in g][0]
    R = [{k.strip().lower(): v for k, v in r.items()} for r in csv.DictReader(open(f, encoding='latin1'))]
    n = lambda k: np.array([float(r[k]) for r in R])
    H, W, A = n('stature') / 10, n('weightkg') / 10, n('age')
    X = np.stack([np.ones_like(H), H - 170, np.log(W / (H / 100) ** 2 / 25), np.minimum(A, 60) - 30], 1)
    Y = np.stack([n(v) / 10 for v in K.values()], 1)
    B = np.linalg.lstsq(X, Y, rcond=None)[0]; C = np.cov((Y - X @ B).T)
    out[s] = dict(b=[[round(float(x), 3) for x in c] for c in B.T], c=[[round(float(x), 2) for x in c] for c in C])
print('// Hecho con tools/cuerpos-reales.py a partir de ANSUR II (datos públicos, 6,068 personas). Solo estadísticas.')
print('export const KEYS = ' + json.dumps(list(K)) + ';\nexport const PEOPLE = ' + json.dumps(out, separators=(',', ':')) + ';')
