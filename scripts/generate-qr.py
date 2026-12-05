#!/usr/bin/env python3
"""Genera las tarjetas QR de presentación como SVG vectorial."""

from __future__ import annotations

import base64
import io
from dataclasses import dataclass
from pathlib import Path
from xml.sax.saxutils import escape

import segno
from PIL import Image

CONTENT = 'https://jmltundercode.github.io/'
ROOT = Path(__file__).resolve().parent.parent
LOGO = ROOT / 'public' / 'logo.png'

RADIUS = 36
GOLD = '#957B2D'
WHITE = '#FFFFFF'
BLACK = '#000000'
FONT = "Poppins, 'Segoe UI', Arial, sans-serif"

NAME = 'Junior Miguel Lara Torres'
TITLE = 'Software Developer | Automations'

LOGO_SIZE = 360
LOGO_CENTER_X = 400
LOGO_CENTER_Y = 300
NAME_Y = 560
TITLE_Y = 612

QR_SIZE = 520
CENTER_LOGO_SIZE = 64
CENTER_LOGO_PAD = 12
BRACKET_OFFSET = 20
BRACKET_LENGTH = 72
BRACKET_STROKE = 8


@dataclass(frozen=True)
class Layout:
    """Geometría de una variante de la tarjeta."""

    axis: str
    width: int
    height: int
    qr_center_x: int
    qr_center_y: int
    divider: str
    output: Path


LAYOUT_X = Layout(
    axis='x',
    width=1600,
    height=800,
    qr_center_x=1200,
    qr_center_y=400,
    divider='vertical',
    output=ROOT / 'qr-x.svg',
)

LAYOUT_Y = Layout(
    axis='y',
    width=800,
    height=1600,
    qr_center_x=400,
    qr_center_y=1200,
    divider='horizontal',
    output=ROOT / 'qr-y.svg',
)

LAYOUTS = (LAYOUT_X, LAYOUT_Y)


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


def build_divider(layout: Layout, length: int) -> str:
    """Dibuja el divisor dorado entre las dos mitades de la tarjeta."""
    half = length // 2
    if layout.divider == 'vertical':
        x = layout.width // 2
        y = layout.qr_center_y - half
        return (
            f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y + length}" '
            f'stroke="{GOLD}" stroke-width="4" stroke-linecap="round" />'
        )
    x = LOGO_CENTER_X - half
    y = layout.height // 2
    return (
        f'<line x1="{x}" y1="{y}" x2="{x + length}" y2="{y}" '
        f'stroke="{GOLD}" stroke-width="4" stroke-linecap="round" />'
    )


def build_svg(layout: Layout, logo_uri: str) -> str:
    qr = segno.make(CONTENT, error='h')
    modules = qr.symbol_size(scale=1, border=0)[0]
    module = QR_SIZE // modules
    qr_drawn = module * modules
    qr_x = layout.qr_center_x - qr_drawn // 2
    qr_y = layout.qr_center_y - qr_drawn // 2
    qr_path = build_qr_path(qr, qr_x, qr_y, module)

    logo_x = LOGO_CENTER_X - LOGO_SIZE // 2
    logo_y = LOGO_CENTER_Y - LOGO_SIZE // 2
    center_logo_half = CENTER_LOGO_SIZE // 2
    center_pad_half = center_logo_half + CENTER_LOGO_PAD
    center_logo_x = layout.qr_center_x - center_logo_half
    center_logo_y = layout.qr_center_y - center_logo_half
    center_pad_x = layout.qr_center_x - center_pad_half
    center_pad_y = layout.qr_center_y - center_pad_half

    bracket_x = qr_x - BRACKET_OFFSET
    bracket_y = qr_y - BRACKET_OFFSET
    bracket_size = qr_drawn + BRACKET_OFFSET * 2

    divider_length = round(qr_drawn * 0.8)

    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="{layout.width}" height="{layout.height}" viewBox="0 0 {layout.width} {layout.height}" role="img" aria-labelledby="qr-title qr-desc">
    <title id="qr-title">Tarjeta de presentación de {escape(NAME)}</title>
    <desc id="qr-desc">Logo, nombre, título profesional y código QR de {escape(CONTENT)}</desc>
    <defs>
        <clipPath id="card-clip">
            <rect x="0" y="0" width="{layout.width}" height="{layout.height}" rx="{RADIUS}" ry="{RADIUS}" />
        </clipPath>
    </defs>
    <g clip-path="url(#card-clip)">
        <rect x="0" y="0" width="{layout.width}" height="{layout.height}" fill="{WHITE}" />
        {build_divider(layout, divider_length)}
        <image href="{logo_uri}" x="{logo_x}" y="{logo_y}" width="{LOGO_SIZE}" height="{LOGO_SIZE}" />
        <text x="{LOGO_CENTER_X}" y="{NAME_Y}" text-anchor="middle" font-family="{FONT}" font-size="50" font-weight="700" fill="{BLACK}">{escape(NAME)}</text>
        <text x="{LOGO_CENTER_X}" y="{TITLE_Y}" text-anchor="middle" font-family="{FONT}" font-size="40" font-weight="500" fill="{GOLD}">{escape(TITLE)}</text>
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
    logo_uri = load_logo(LOGO, LOGO_SIZE)
    for layout in LAYOUTS:
        layout.output.write_text(build_svg(layout, logo_uri), encoding='utf-8')
        print(f'QR {layout.axis} generado en {layout.output}')


if __name__ == '__main__':
    main()
