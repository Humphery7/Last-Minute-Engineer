"""Build the print master in millimetres from selector detents."""
import json, math
from pathlib import Path
root = Path(__file__).resolve().parent
marks = []
for degrees, text in json.loads((root/'stops.json').read_text()):
    angle = math.radians(degrees)
    radius = 30 if degrees in (277,289,301) else 27
    color = '#ffbc4a' if 134 <= degrees <= 226 else '#f1f4f5'
    marks.append(f'<path transform="rotate({degrees})" d="M0 -21V-23.6" stroke="{color}" stroke-width="1"/>')
    marks.append(f'<text x="{radius*math.sin(angle):.2f}" y="{-radius*math.cos(angle):.2f}" fill="{color}">{text}</text>')
(root/'print.svg').write_text((root/'face.svg').read_text().replace('<!-- stops -->','\n'.join(marks)))
