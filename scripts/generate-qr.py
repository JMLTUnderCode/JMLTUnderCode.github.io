#!/usr/bin/env python3
"""Genera la tarjeta QR de presentación como SVG vectorial."""

from __future__ import annotations

import base64
import io
from pathlib import Path
from xml.sax.saxutils import escape

import segno
from PIL import Image

CONTENT = 'https://jmltundercode.github.io/'
ROOT = Path(__file__).resolve().parent.parent
LOGO = ROOT / 'public' / 'logo.png'
OUTPUT = ROOT / 'qr.svg'

WIDTH = 1600
HEIGHT = 800
RADIUS = 36
GOLD = '#957B2D'
WHITE = '#FFFFFF'
BLACK = '#000000'
FONT = "Poppins, 'Segoe UI', Arial, sans-serif"

NAME = 'Junior Miguel Lara Torres'
TITLE = 'Software Developer | Automations'

LOGO_SIZE = 360
LOGO_X = WIDTH // 4
LOGO_Y = 300
NAME_Y = 560
TITLE_Y = 612

QR_SIZE = 520
QR_CENTER_X = (WIDTH // 4) * 3
QR_CENTER_Y = HEIGHT // 2
CENTER_LOGO_SIZE = 64
CENTER_LOGO_PAD = 12
BRACKET_OFFSET = 20
BRACKET_LENGTH = 72
BRACKET_STROKE = 8


def load_logo(path: Path, size: int) -> str:
    """Normaliza cualquier logo a un PNG cuadrado de tamaño fijo en base64."""
    with Image.open(path) as image:
        logo = image.convert('RGBA')
        scale = size / max(logo.size)
        logo = logo.resize(
            (max(1, round(logo.width * scale)), max(1, round(logo.height * scale))),
            Image.LANCZOS,
        )
        canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        canvas.alpha_composite(logo, ((size - logo.width) // 2, (size - logo.height) // 2))
        buffer = io.BytesIO()
        canvas.save(buffer, format='PNG')
        encoded = base64.b64encode(buffer.getvalue()).decode('ascii')
        return f'data:image/png;base64,{encoded}'


def build_qr_path(qr: segno.QRCode, x: int, y: int, module: int) -> str:
    """Convierte la matriz del QR en un único path SVG."""
    commands: list[str] = []
    for row_index, row in enumerate(qr.matrix_iter(scale=1, border=0)):
        for column_index, value in enumerate(row):
            if not value:
                continue
            px = x + column_index * module
            py = y + row_index * module
            commands.append(f'M{px} {py}h{module}v{module}h-{module}z')
    return ''.join(commands)


def build_brackets(x: int, y: int, size: int) -> str:
    """Dibuja solo las cuatro esquinas del QR."""
    length = BRACKET_LENGTH
    return (
        f'<path d="M{x} {y + length}V{y}H{x + length}" />'
        f'<path d="M{x + size - length} {y}H{x + size}V{y + length}" />'
        f'<path d="M{x} {y + size - length}V{y + size}H{x + length}" />'
        f'<path d="M{x + size - length} {y + size}H{x + size}V{y + size - length}" />'
    )


def build_svg() -> str:
    logo_uri = load_logo(LOGO, LOGO_SIZE)

    qr = segno.make(CONTENT, error='h')
    modules = qr.symbol_size(scale=1, border=0)[0]
    module = QR_SIZE // modules
    qr_drawn = module * modules
    qr_x = QR_CENTER_X - qr_drawn // 2
    qr_y = QR_CENTER_Y - qr_drawn // 2
    qr_path = build_qr_path(qr, qr_x, qr_y, module)

    logo_x = LOGO_X - LOGO_SIZE // 2
    logo_y = LOGO_Y - LOGO_SIZE // 2
    center_logo_half = CENTER_LOGO_SIZE // 2
    center_pad_half = center_logo_half + CENTER_LOGO_PAD
    center_logo_x = QR_CENTER_X - center_logo_half
    center_logo_y = QR_CENTER_Y - center_logo_half
    center_pad_x = QR_CENTER_X - center_pad_half
    center_pad_y = QR_CENTER_Y - center_pad_half

    bracket_x = qr_x - BRACKET_OFFSET
    bracket_y = qr_y - BRACKET_OFFSET
    bracket_size = qr_drawn + BRACKET_OFFSET * 2

    divider_height = round(qr_drawn * 0.8)
    divider_y = QR_CENTER_Y - divider_height // 2

    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="{WIDTH}" height="{HEIGHT}" viewBox="0 0 {WIDTH} {HEIGHT}" role="img" aria-labelledby="qr-title qr-desc">
    <title id="qr-title">Tarjeta de presentación de {escape(NAME)}</title>
    <desc id="qr-desc">Logo, nombre, título profesional y código QR de {escape(CONTENT)}</desc>
    <defs>
        <clipPath id="card-clip">
            <rect x="0" y="0" width="{WIDTH}" height="{HEIGHT}" rx="{RADIUS}" ry="{RADIUS}" />
        </clipPath>
    </defs>
    <g clip-path="url(#card-clip)">
        <rect x="0" y="0" width="{WIDTH}" height="{HEIGHT}" fill="{WHITE}" />
        <line x1="{WIDTH // 2}" y1="{divider_y}" x2="{WIDTH // 2}" y2="{divider_y + divider_height}" stroke="{GOLD}" stroke-width="4" stroke-linecap="round" />
        <image href="{logo_uri}" x="{logo_x}" y="{logo_y}" width="{LOGO_SIZE}" height="{LOGO_SIZE}" />
        <text x="{LOGO_X}" y="{NAME_Y}" text-anchor="middle" font-family="{FONT}" font-size="50" font-weight="700" fill="{BLACK}">{escape(NAME)}</text>
        <text x="{LOGO_X}" y="{TITLE_Y}" text-anchor="middle" font-family="{FONT}" font-size="40" font-weight="500" fill="{GOLD}">{escape(TITLE)}</text>
        <rect x="{qr_x}" y="{qr_y}" width="{qr_drawn}" height="{qr_drawn}" fill="{WHITE}" />
        <path d="{qr_path}" fill="{BLACK}" />
        <rect x="{center_pad_x}" y="{center_pad_y}" width="{center_pad_half * 2}" height="{center_pad_half * 2}" rx="14" ry="14" fill="{WHITE}" />
        <image href="{logo_uri}" x="{center_logo_x}" y="{center_logo_y}" width="{CENTER_LOGO_SIZE}" height="{CENTER_LOGO_SIZE}" />
        <g fill="none" stroke="{GOLD}" stroke-width="{BRACKET_STROKE}" stroke-linecap="round">
            {build_brackets(bracket_x, bracket_y, bracket_size)}
        </g>
    </g>
</svg>
'''


def main() -> None:
    OUTPUT.write_text(build_svg(), encoding='utf-8')
    print(f'QR generado en {OUTPUT}')


if __name__ == '__main__':
    main()
