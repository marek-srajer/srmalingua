"""Nový vzhled v4.1 (hravý, podle návrhu ve Figmě).

Z původních předgenerovaných stylů Tailwind 3 (tools/tailwind-zaklad.css) vyrobí public/tailwind.css,
ve kterém jsou barvy přemapované na novou paletu. Funguje pro světlý i tmavý režim, protože se mění
přímo hodnoty barev (slate = krémová/inkoustová, emerald = značková zelená, amber = sluníčko,
violet/purple/indigo = fialová cechů, sky = modrá poslechu, rose = korálová srdíček).
Spouští ho build-production.py; ruční úprava public/tailwind.css by se přepsala.
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'tools', 'tailwind-zaklad.css')
OUT = os.path.join(ROOT, 'public', 'tailwind.css')

SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']
OLD = {
    'slate': ['248 250 252', '241 245 249', '226 232 240', '203 213 225', '148 163 184', '100 116 139', '71 85 105', '51 65 85', '30 41 59', '15 23 42', '2 6 23'],
    'emerald': ['236 253 245', '209 250 229', '167 243 208', '110 231 183', '52 211 153', '16 185 129', '5 150 105', '4 120 87', '6 95 70', '6 78 59', '2 44 34'],
    'amber': ['255 251 235', '254 243 199', '253 230 138', '252 211 77', '251 191 36', '245 158 11', '217 119 6', '180 83 9', '146 64 14', '120 53 15', '69 26 3'],
    'violet': ['245 243 255', '237 233 254', '221 214 254', '196 181 253', '167 139 250', '139 92 246', '124 58 237', '109 40 217', '91 33 182', '76 29 149', '46 16 101'],
    'purple': ['250 245 255', '243 232 255', '233 213 255', '216 180 254', '192 132 252', '168 85 247', '147 51 234', '126 34 206', '107 33 168', '88 28 135', '59 7 100'],
    'indigo': ['238 242 255', '224 231 255', '199 210 254', '165 180 252', '129 140 248', '99 102 241', '79 70 229', '67 56 202', '55 48 163', '49 46 129', '30 27 75'],
    'sky': ['240 249 255', '224 242 254', '186 230 253', '125 211 252', '56 189 248', '14 165 233', '2 132 199', '3 105 161', '7 89 133', '12 74 110', '8 47 73'],
    'rose': ['255 241 242', '255 228 230', '254 205 211', '253 164 175', '251 113 133', '244 63 94', '225 29 72', '190 18 60', '159 18 57', '136 19 55', '76 5 25'],
}
VIOLET = ['#F5F2FF', '#EEE9FF', '#DCD3FF', '#C2B4FF', '#9F8AFF', '#7C5CFF', '#6A48F0', '#5A3FD6', '#4630A8', '#362584', '#21165A']
NEW = {
    # krém (světlý režim) -> inkoustová modrofialová (tmavý režim)
    'slate': ['#FFF8EE', '#F6EFE4', '#ECE3D6', '#DAD1C3', '#A3A1B8', '#6B7090', '#4F5476', '#383D63', '#262A4A', '#1A1D38', '#11132A'],
    'emerald': ['#EDFAF3', '#DDF6E8', '#B7EBCF', '#86DCB0', '#4FC98D', '#2BB673', '#1F9E61', '#1A8A55', '#166B44', '#12583A', '#0B3424'],
    'amber': ['#FFFAEB', '#FFF3CC', '#FFE79A', '#FFDA66', '#FFC93C', '#F5B400', '#D99A00', '#9A6B00', '#7A5400', '#5E4100', '#3D2C00'],
    'violet': VIOLET, 'purple': VIOLET, 'indigo': VIOLET,
    'sky': ['#F0F8FF', '#E1F1FF', '#BFE1FF', '#8FCBFF', '#62B7FF', '#3EA6FF', '#1F8DE8', '#1A6FB8', '#175C96', '#144C7A', '#0C2F4F'],
    'rose': ['#FFF1F1', '#FFE3E3', '#FFC9C9', '#FFA3A3', '#FF8585', '#FF6B6B', '#EE4F4F', '#CC3B3B', '#A32F2F', '#852828', '#4A1414'],
}
EXTRA = {'247 249 252': '#FFF8EE', '240 253 244': '#FFF8EE', '239 246 255': '#F6EFE4'}


# Třídy, které v původních stylech nebyly (styly se negenerují znovu, proto se doplňují ručně)
EXTRA_CSS = (
    '.ring-emerald-200\\/80{--tw-ring-color:rgb(183 235 207 / 0.8)}'
    '.dark\\:ring-emerald-900\\/70:is(.dark *){--tw-ring-color:rgb(18 88 58 / 0.7)}'
    '.w-8{width:2rem}'
    '@media (min-width: 1024px){.lg\\:col-span-12{grid-column:span 12 / span 12}}'
    + open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'srma-extra.css'), encoding='utf-8').read()
)


def rgb(h):
    h = h.lstrip('#')
    return ' '.join(str(int(h[i:i + 2], 16)) for i in (0, 2, 4))


def build():
    css = open(SRC, encoding='utf-8').read()
    mapping = dict(EXTRA)
    for fam, olds in OLD.items():
        for old, new in zip(olds, NEW[fam]):
            mapping.setdefault(old, new)
    rgbmap = {k: rgb(v) for k, v in mapping.items()}
    css = re.sub(r'rgb\((\d+ \d+ \d+)', lambda m: 'rgb(' + rgbmap.get(m.group(1), m.group(1)), css)
    hexmap = {}
    for old, new in mapping.items():
        r, g, b = (int(x) for x in old.split())
        hexmap['#%02x%02x%02x' % (r, g, b)] = new
    css = re.sub(r'(?<!\\)#[0-9a-fA-F]{6}\b', lambda m: hexmap.get(m.group(0).lower(), m.group(0)), css)  # ne v názvech tříd (\#F7F9FC)
    # písmo: Nunito všude, i u prvků s třídou font-sans
    css = css.replace('ui-sans-serif, system-ui, sans-serif', "'Nunito', ui-sans-serif, system-ui, sans-serif")
    css += EXTRA_CSS
    open(OUT, 'w', encoding='utf-8').write(css)
    return len(mapping)


if __name__ == '__main__':
    print('retheme: %d barev přemapováno' % build())
