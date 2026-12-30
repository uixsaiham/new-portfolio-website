"""Render the portfolio's device mockups with Blender (free, blender.org).

  python3 scripts/mockups/render.py                 all mockups
  python3 scripts/mockups/render.py riskos-hero     only the named ones
  python3 scripts/mockups/render.py --draft NAME    small and quick, saved as PNG in the temp folder

Screens are in scripts/mockups/screens/. Finished images go to assets/images/devices/.
Each is saved in three widths: -1200, the listed width, and -xl (1.6 times it) for sharp screens.
Needs Blender 4.5 (set BLENDER=/path/to/Blender if it is not in /Applications) and cwebp.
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
    'studysprint-hero': ('arc', ['ss-exams', 'ss-week', 'ss-today', 'ss-focus', 'ss-progress'], 0, 2400, 1060),
    'studysprint-setup': ('phones', ['ss-setup-exams', 'ss-setup-hours', 'ss-setup-ready'], 0, 2000, 1200),
    'studysprint-move': ('phones', ['ss-week', 'ss-move'], 0, 1800, 1200),
    'studysprint-focus': ('phones', ['ss-focus', 'ss-done'], 0, 1800, 1200),
    'studysprint-recall': ('phones', ['ss-recall-try', 'ss-recall-check'], 0, 1800, 1200),
    'studysprint-readiness': ('phones', ['ss-exams', 'ss-progress'], 0, 1800, 1200),
    'studysprint-catchup': ('phones', ['ss-catchup', 'ss-catchup-week', 'ss-exam-day', 'ss-rebalanced'], 0, 2400, 1060),
    'homecue-hero': ('arc', ['hc-calendar', 'hc-home', 'hc-today', 'hc-card', 'hc-bills'], 0, 2400, 1060),
    'homecue-setup': ('phones', ['hc-setup-home', 'hc-setup-care', 'hc-setup-ready'], 0, 2000, 1200),
    'homecue-howto': ('phones', ['hc-guide', 'hc-logged'], 0, 1800, 1200),
    'homecue-home': ('phones', ['hc-home', 'hc-item'], 0, 1800, 1200),
    'homecue-add': ('phones', ['hc-scan', 'hc-warranty', 'hc-booking', 'hc-dose'], 0, 2400, 1060),
    'homecue-emergency': ('phones', ['hc-stopcock', 'hc-card', 'hc-leak', 'hc-sitter'], 0, 2400, 1060),
    'sheba-hero': ('arc', ['sh-savings', 'sh-services', 'sh-pay', 'sh-shop', 'sh-card'], 0, 2400, 1060),
    'sheba-send': ('phones', ['sh-pay', 'sh-sent', 'sh-split'], 0, 2000, 1200),
    'sheba-save': ('phones', ['sh-savings', 'sh-autosave'], 0, 1800, 1200),
    'sheba-spend': ('phones', ['sh-card', 'sh-bnpl'], 0, 1800, 1200),
    'sheba-book': ('phones', ['sh-cart', 'sh-address', 'sh-slots', 'sh-review'], 0, 2400, 1060),
    'sheba-paid': ('phones', ['sh-paywith', 'sh-booked', 'sh-order'], 0, 2000, 1200),
    'sheba-verify': ('phones', ['sh-idtype', 'sh-selfie', 'sh-verified'], 0, 2000, 1200),
    'sheba-daily': ('phones', ['sh-qr', 'sh-bill', 'sh-gift', 'sh-limits'], 0, 2400, 1060),
    'sheba-moving': ('phones', ['sh-shifting', 'sh-trip'], 0, 1800, 1200),
    'sheba-rewards': ('phones', ['sh-rewards', 'sh-deal'], 0, 1800, 1200),
    'sheba-shop': ('phones', ['sh-shop', 'sh-product', 'sh-bid', 'sh-refer'], 0, 2400, 1060),
    'alafrah-hero': ('trio', ['al-home', 'alt-detail', 'al-phone-home'], 0, 2400, 1400),
    'alafrah-building': ('tablets', ['alt-projects', 'alt-detail'], 0, 2400, 1500),
    'alafrah-cost': ('monitor', ['al-calc'], 14, 1800, 1300),
    'alafrah-visit': ('monitor', ['al-visit'], -14, 1800, 1300),
    'alafrah-phones': ('phones', ['al-phone-home', 'al-phone-list', 'al-phone-detail', 'al-phone-calc'], 0, 2400, 1060),
    'diti-hero': ('desk', ['diti-home', 'diti-tablet-why', 'diti-phone-pathway'], 0, 2400, 1400),
    'diti-pathway': ('laptop', ['diti-pathway'], 0, 2400, 1500),
    'diti-finder': ('monitor-tablet', ['diti-finder', 'diti-tablet-finder'], 0, 2400, 1500),
    'diti-fees': ('laptop-phone', ['diti-fees', 'diti-phone-fees'], 0, 2400, 1500),
    'diti-phones': ('flat', ['diti-phone-home', 'diti-phone-pathway', 'diti-phone-finder', 'diti-phone-steps'], 0, 2400, 1160),
    'websocify-hero': ('laptop-phone', ['cx-ws-fan', 'cx-ws-approve'], 0, 2400, 1500),
    'websocify-tune': ('laptop', ['cx-ws-tune'], 16, 1800, 1200),
    'websocify-week': ('laptop', ['cx-ws-week'], -16, 1800, 1200),
    'portal-hero': ('monitor-phone', ['cx-ap-map', 'cx-ap-route'], 0, 2400, 1500),
    'portal-fill': ('laptop', ['cx-ap-fill'], 16, 1800, 1200),
    'portal-fit': ('laptop', ['cx-ap-fit'], -16, 1800, 1200),
    'portal-student': ('monitor', ['cx-ap-student'], 0, 2400, 1734),
    'portal-phones': ('arc', ['cx-ap-offer', 'cx-ap-route', 'cx-ap-money', 'cx-ap-talk', 'cx-ap-dip'], 0, 2400, 1060),
    'portal-money': ('monitor', ['cx-ap-pay'], 14, 1800, 1300),
    'portal-home': ('laptop', ['cx-ap-home'], 0, 2400, 1500),
    'portal-meet': ('laptop', ['cx-ap-meet'], 16, 1800, 1200),
    'portal-team': ('monitor', ['cx-ap-team'], -14, 1800, 1300),
    'portal-pair': ('duo', ['cx-ap-friend', 'cx-ap-withdraw'], 0, 2400, 1500),
    'flagship-hero': ('trio', ['cx-fl-largest', 'cx-fl-seat', 'cx-fl-ticket'], 0, 2400, 1400),
    'flagship-standard': ('laptop', ['cx-fl-standard'], 16, 1800, 1200),
    'flagship-phones': ('phones', ['cx-fl-needs', 'cx-fl-ticket'], 0, 1800, 1200),
    'supply-hero': ('duo', ['cx-b2-fill', 'cx-b2-shelf'], 0, 2400, 1500),
    'supply-van': ('monitor', ['cx-b2-van'], -14, 1800, 1300),
    'supply-phones': ('flat', ['cx-b2-fill', 'cx-b2-count', 'cx-b2-pay'], 0, 2400, 1160),
    'finflow-hero': ('laptop-phone', ['cx-ff-try', 'cx-ff-alert'], 0, 2400, 1500),
    'finflow-dip': ('laptop', ['cx-ff-dip'], 16, 1800, 1200),
    'finflow-safe': ('laptop', ['cx-ff-safe'], -16, 1800, 1200),
    'finflow-send': ('monitor', ['cx-ff-send'], 0, 2400, 1734),
    'skraggle-hero': ('fan', ['cx-sk-pay', 'cx-sk-choose', 'cx-sk-reveal'], 0, 2400, 1500),
    'skraggle-build': ('laptop', ['cx-sk-build'], 16, 1800, 1200),
    'skraggle-wall': ('monitor', ['cx-sk-wall'], 0, 2400, 1734),
    'beyond-hero': ('fan', ['bt-scan', 'bt-details', 'bt-priyo'], 0, 2400, 1500),
    'beyond-pay': ('arc', ['bt-scan', 'bt-send', 'bt-added', 'bt-done'], 0, 2400, 1060),
    'beyond-check': ('solo', ['bt-new'], 20, 1300, 1250),
    'beyond-full': ('solo', ['bt-full'], -20, 1300, 1250),
    'beyond-history': ('cascade', ['bt-agents', 'bt-priyo', 'bt-actions', 'bt-history'], 0, 2400, 1160),
    'gohome-hero': ('duo', ['gh-match', 'gh-setup'], 0, 2400, 1500),
    'gohome-steps': ('flat', ['gh-setup', 'gh-match', 'gh-why'], 0, 2400, 1160),
    'scholarship-hero': ('laptop-phone', ['cx-sc-back', 'cx-sc-left'], 0, 2400, 1500),
    'scholarship-match': ('solo', ['cx-sc-match'], 20, 1300, 1250),
    'scholarship-photo': ('solo', ['cx-sc-photo'], -20, 1300, 1250),
    'scholarship-phones': ('flat', ['cx-sc-left', 'cx-sc-story', 'cx-sc-sent'], 0, 2400, 1160),
    'ukmc-hero': ('monitor-phone', ['cx-uk-home', 'cx-uk-told'], 0, 2400, 1500),
    'ukmc-clash': ('laptop', ['cx-uk-clash'], 16, 1800, 1200),
    'ukmc-move': ('laptop', ['cx-uk-move'], -16, 1800, 1200),
    'ukmc-phones': ('duo', ['cx-uk-here', 'cx-uk-told'], 0, 2400, 1500),
    'dependopolis-hero': ('trio', ['cx-dp-walk', 'cx-dp-approve', 'cx-dp-task'], 0, 2400, 1400),
    'dependopolis-point': ('laptop', ['cx-dp-point'], 0, 2400, 1500),
    'dependopolis-again': ('monitor', ['cx-dp-again'], 14, 1800, 1300),
    'dependopolis-split': ('monitor', ['cx-dp-split'], -14, 1800, 1300),
    'jobify-hero': ('cascade', ['cx-jb-matter', 'cx-jb-jobs', 'cx-jb-fit', 'cx-jb-apply', 'cx-jb-track'], 0, 2400, 1160),
    'jobify-search': ('phones', ['cx-jb-matter', 'cx-jb-jobs'], 0, 1800, 1200),
    'jobify-apply': ('phones', ['cx-jb-fit', 'cx-jb-apply'], 0, 1800, 1200),
    'jobify-answer': ('duo', ['cx-jb-quiet', 'cx-jb-track'], 0, 2400, 1500),
    'stylii-hero': ('fan', ['cx-st-visit', 'cx-st-look', 'cx-st-time'], 0, 2400, 1500),
    'stylii-build': ('duo', ['cx-st-time', 'cx-st-visit'], 0, 2400, 1500),
    'stylii-day': ('flat', ['cx-st-book', 'cx-st-day', 'cx-st-late'], 0, 2400, 1160),
    'orbyt-compare': ('laptop', ['orbyt-compare'], 16, 1800, 1200),
    'orbyt-product': ('laptop', ['orbyt-product'], -16, 1800, 1200),
    'orbyt-checkout': ('control', ['orbyt-bag', 'orbyt-ship', 'orbyt-pay'], 0, 2400, 1000),
    'orbyt-track': ('laptop', ['orbyt-track'], 0, 2400, 1500),
}

XL = 1.6
names = [a for a in sys.argv[1:] if not a.startswith('--')] or list(JOBS)
draft = '--draft' in sys.argv
unknown = [n for n in names if n not in JOBS]
if unknown:
    sys.exit(f'Unknown mockup: {", ".join(unknown)}. Choose from: {", ".join(JOBS)}')
tmp = Path(tempfile.mkdtemp(prefix='mockups-'))
OUT.mkdir(parents=True, exist_ok=True)
for name in names:
    scene, screens, turn, w, h = JOBS[name]
    k = 0.3 if draft else XL
    png = tmp / f'{name}.png'
    job = dict(scene=scene, screens=[str(HERE / 'screens' / f'{s}.webp') for s in screens], turn=turn,
               w=round(w * k), h=round(h * k), samples=24 if draft else 40, out=str(png))
    run = subprocess.run([BLENDER, '-b', '--factory-startup', '-P', str(HERE / 'devices.py'), '--', json.dumps(job)],
                         capture_output=True, text=True)
    if not png.exists():
        sys.exit(f'{name} failed:\n{run.stdout[-1500:]}\n{run.stderr[-1500:]}')
    if draft:
        print(png)
        continue
    for suffix, width in (('-xl', round(w * XL)), ('', w), ('-1200', 1200)):
        subprocess.run(['cwebp', '-quiet', '-q', '90', '-alpha_q', '90', '-m', '6', '-sharp_yuv', '-resize', str(width), '0',
                        str(png), '-o', str(OUT / f'{name}{suffix}.webp')], check=True)
    print('done', name)
