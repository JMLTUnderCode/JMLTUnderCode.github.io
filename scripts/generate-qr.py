#!/usr/bin/env python3
"""Genera el codigo QR del dominio base como SVG vectorial."""

import segno

CONTENT = 'https://jmltundercode.github.io/'
OUTPUT = 'qr.svg'


def main() -> None:
    qr = segno.make(CONTENT, error='m')
    qr.save(OUTPUT, scale=4, border=2)
    print(f'QR generado en {OUTPUT}')


if __name__ == '__main__':
    main()