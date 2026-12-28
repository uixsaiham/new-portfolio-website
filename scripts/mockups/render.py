"""Render the portfolio's device mockups with Blender (free, blender.org).

  python3 scripts/mockups/render.py                 all mockups
  python3 scripts/mockups/render.py riskos-hero     only the named ones
  python3 scripts/mockups/render.py --draft NAME    small and quick, saved as PNG in the temp folder

Screens are in scripts/mockups/screens/. Finished images go to assets/images/devices/.
Needs Blender (set BLENDER=/path/to/Blender if it is not in /Applications) and cwebp.
"""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / 'assets/images/devices'
BLENDER = os.environ.get('BLENDER') or shutil.which('blender') or '/Applications/Blender.app/Contents/MacOS/Blender'

# name: scene, screens, turn in degrees, width, height
JOBS = {
    'riskos-hero': ('laptop-phone', ['f-exec', 'risk-exec'], 0, 2400, 1500),
    'riskos-map': ('laptop', ['f-matrix'], 0, 2400, 1500),
    'riskos-register': ('laptop', ['f-register'], 16, 1800, 1200),
    'riskos-score': ('laptop', ['f-residual'], -16, 1800, 1200),
    'riskos-phones': ('phones', ['risk-ops', 'risk-exec', 'risk-actions'], 0, 2000, 1200),
    'inventoryos-hero': ('desk', ['jd-dashboard', 'jt-sales', 'inv-stock'], 0, 2400, 1400),
    'inventoryos-stock': ('monitor-tablet', ['jd-inventory', 'jt-warehouses'], 0, 2400, 1500),
    'inventoryos-buying': ('monitor', ['jd-purchases'], 14, 1800, 1300),
    'inventoryos-barcodes': ('monitor', ['jd-products-barcodes'], -14, 1800, 1300),
    'inventoryos-phones': ('phones', ['inv-dash', 'inv-prod', 'inv-wh', 'inv-sales'], 0, 2400, 1060),
    'bhe-crm-hero': ('laptop', ['bhe-crm-dashboard-laptop-4x'], 0, 2400, 1500),
    'bhe-ambassador-hero': ('laptop-phone', ['amb-home', 'amb-phone-dash'], 0, 2400, 1500),
    'exzell-it-hero': ('monitor-phone', ['ex-home', 'ex-phone-home'], 0, 2400, 1500),
    'commerceos-hero': ('control', ['cos-orders', 'cos-dash', 'cos-finance'], 0, 2400, 1000),
    'commerceos-warehouse': ('tablets', ['cos-tablet-picking', 'cos-tablet-packing'], 0, 2400, 1500),
    'commerceos-stock': ('laptop', ['cos-stock'], 16, 1800, 1200),
    'commerceos-buying': ('laptop', ['cos-buying'], -16, 1800, 1200),
    'commerceos-phones': ('cascade', ['cos-phone-finance', 'cos-phone-customers', 'cos-phone-stock', 'cos-phone-orders', 'cos-phone-picking'], 0, 2400, 1160),
    'orbyt-hero': ('laptop', ['orbyt-home'], 0, 2400, 1500),
    'exzell-it-problem': ('trio', ['ex-problem', 'ex-tablet-services'], 0, 2400, 1400),
    'exzell-it-journey': ('laptop', ['ex-process'], 16, 1800, 1200),
    'exzell-it-system': ('laptop', ['ex-ds'], -16, 1800, 1200),
    'exzell-it-phones': ('flat', ['ex-phone-menu', 'ex-phone-home', 'ex-phone-problem', 'ex-phone-process', 'ex-phone-contact'], 0, 2400, 1160),
    'bhe-ambassador-dashboard': ('monitor-tablet', ['amb-dash', 'amb-tablet-referrals'], 0, 2400, 1500),
    'bhe-ambassador-wallet': ('laptop', ['amb-wallet'], 16, 1800, 1200),
    'bhe-ambassador-levels': ('laptop', ['amb-ach'], -16, 1800, 1200),
    'bhe-ambassador-phones': ('arc', ['amb-phone-home', 'amb-phone-ref', 'amb-phone-dash', 'amb-phone-wallet', 'amb-phone-ach'], 0, 2400, 1060),
    'alafrah-hero': ('trio', ['al-home', 'alt-detail', 'al-phone-home'], 0, 2400, 1400),
    'alafrah-building': ('tablets', ['alt-projects', 'alt-detail'], 0, 2400, 1500),
    'alafrah-cost': ('monitor', ['al-calc'], 14, 1800, 1300),
    'alafrah-visit': ('monitor', ['al-visit'], -14, 1800, 1300),
    'alafrah-phones': ('phones', ['al-phone-home', 'al-phone-list', 'al-phone-detail', 'al-phone-calc'], 0, 2400, 1060),
}

names = [a for a in sys.argv[1:] if not a.startswith('--')] or list(JOBS)
draft = '--draft' in sys.argv
unknown = [n for n in names if n not in JOBS]
if unknown:
    sys.exit(f'Unknown mockup: {", ".join(unknown)}. Choose from: {", ".join(JOBS)}')
tmp = Path(tempfile.mkdtemp(prefix='mockups-'))
OUT.mkdir(parents=True, exist_ok=True)
for name in names:
    scene, screens, turn, w, h = JOBS[name]
    k = 0.3 if draft else 1
    png = tmp / f'{name}.png'
    job = dict(scene=scene, screens=[str(HERE / 'screens' / f'{s}.webp') for s in screens], turn=turn,
               w=int(w * k), h=int(h * k), samples=24 if draft else 110, out=str(png))
    run = subprocess.run([BLENDER, '-b', '--factory-startup', '-P', str(HERE / 'devices.py'), '--', json.dumps(job)],
                         capture_output=True, text=True)
    if not png.exists():
        sys.exit(f'{name} failed:\n{run.stdout[-1500:]}\n{run.stderr[-1500:]}')
    if draft:
        print(png)
        continue
    for suffix, width in (('', w), ('-1200', 1200)):
        subprocess.run(['cwebp', '-quiet', '-q', '84', '-alpha_q', '90', '-m', '6', '-resize', str(width), '0',
                        str(png), '-o', str(OUT / f'{name}{suffix}.webp')], check=True)
    print('done', name)
