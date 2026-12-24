"""Genera comprobantes de transferencia INVENTADOS para la demostración.

Ningún dato es real: el banco, las personas, las cuentas y las claves son ficticios.
Uso: python generar_comprobantes.py <carpeta_salida>
"""
import sys
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

COMPROBANTES = [
    {"folio": "TRF-2026-004817", "fecha": "02/12/2026", "hora": "10:24:51",
     "ordenante": "Comercializadora Ejemplo S.A. de C.V.", "cuenta_origen": "**** **** 4821",
     "beneficiario": "Distribuidora Ficticia del Norte", "cuenta_destino": "**** **** 7730",
     "banco_destino": "Banco Demostración", "concepto": "Pago factura A-1182",
     "referencia": "1182", "rastreo": "DEMO20261202004817", "monto": 18450.00},
    {"folio": "TRF-2026-004902", "fecha": "05/12/2026", "hora": "16:02:13",
     "ordenante": "Comercializadora Ejemplo S.A. de C.V.", "cuenta_origen": "**** **** 4821",
     "beneficiario": "Servicios Logísticos Muestra", "cuenta_destino": "**** **** 1094",
     "banco_destino": "Banco de Prueba", "concepto": "Fletes noviembre",
     "referencia": "3307", "rastreo": "DEMO20261205004902", "monto": 7320.50},
    {"folio": "TRF-2026-005066", "fecha": "11/12/2026", "hora": "09:47:38",
     "ordenante": "Comercializadora Ejemplo S.A. de C.V.", "cuenta_origen": "**** **** 4821",
     "beneficiario": "Papelería y Empaques Modelo", "cuenta_destino": "**** **** 5512",
     "banco_destino": "Banco Demostración", "concepto": "Cajas y etiquetas",
     "referencia": "0915", "rastreo": "DEMO20261211005066", "monto": 3985.00},
    {"folio": "TRF-2026-005213", "fecha": "18/12/2026", "hora": "13:15:02",
     "ordenante": "Comercializadora Ejemplo S.A. de C.V.", "cuenta_origen": "**** **** 4821",
     "beneficiario": "Mantenimiento Industrial Prueba", "cuenta_destino": "**** **** 2268",
     "banco_destino": "Banco de Prueba", "concepto": "Servicio preventivo montacargas",
     "referencia": "4471", "rastreo": "DEMO20261218005213", "monto": 12600.00},
]

TINTA = HexColor("#1F2A44")
GRIS = HexColor("#6B7280")
LINEA = HexColor("#D9DEE7")
ACENTO = HexColor("#2F6FDE")


def comprobante(ruta: Path, c: dict) -> None:
    pdf = canvas.Canvas(str(ruta), pagesize=letter)
    w, h = letter
    pdf.setTitle(f"Comprobante {c['folio']}")

    # Encabezado (banco inventado)
    pdf.setFillColor(ACENTO)
    pdf.rect(0, h - 90, w, 90, stroke=0, fill=1)
    pdf.setFillColor(HexColor("#FFFFFF"))
    pdf.setFont("Helvetica-Bold", 20)
    pdf.drawString(50, h - 52, "Banco Ejemplo")
    pdf.setFont("Helvetica", 11)
    pdf.drawRightString(w - 50, h - 52, "Comprobante de transferencia SPEI")
    pdf.setFont("Helvetica", 8)
    pdf.drawString(50, h - 72, "DOCUMENTO DE DEMOSTRACIÓN · DATOS FICTICIOS")

    y = h - 140
    pdf.setFillColor(TINTA)
    pdf.setFont("Helvetica-Bold", 13)
    pdf.drawString(50, y, "Operación exitosa")
    pdf.setFont("Helvetica", 10)
    pdf.setFillColor(GRIS)
    pdf.drawRightString(w - 50, y, f"Folio: {c['folio']}")

    filas = [
        ("Fecha de operación", f"{c['fecha']}  {c['hora']}"),
        ("Ordenante", c["ordenante"]),
        ("Cuenta de origen", c["cuenta_origen"]),
        ("Beneficiario", c["beneficiario"]),
        ("Cuenta de destino", c["cuenta_destino"]),
        ("Banco destino", c["banco_destino"]),
        ("Concepto de pago", c["concepto"]),
        ("Referencia numérica", c["referencia"]),
        ("Clave de rastreo", c["rastreo"]),
    ]
    y -= 30
    for etiqueta, valor in filas:
        pdf.setStrokeColor(LINEA)
        pdf.line(50, y - 8, w - 50, y - 8)
        pdf.setFillColor(GRIS)
        pdf.setFont("Helvetica", 10)
        pdf.drawString(50, y, etiqueta)
        pdf.setFillColor(TINTA)
        pdf.setFont("Helvetica-Bold", 10)
        pdf.drawRightString(w - 50, y, valor)
        y -= 30

    y -= 10
    pdf.setFillColor(HexColor("#F1F5FD"))
    pdf.roundRect(50, y - 30, w - 100, 54, 8, stroke=0, fill=1)
    pdf.setFillColor(TINTA)
    pdf.setFont("Helvetica", 11)
    pdf.drawString(66, y - 8, "Importe transferido")
    pdf.setFont("Helvetica-Bold", 18)
    pdf.drawRightString(w - 66, y - 10, f"${c['monto']:,.2f} MXN")

    pdf.setFont("Helvetica", 8)
    pdf.setFillColor(GRIS)
    pdf.drawString(50, 60, "Este comprobante fue generado para una demostración de portafolio. No tiene validez.")
    pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    salida = Path(sys.argv[1] if len(sys.argv) > 1 else "comprobantes")
    salida.mkdir(parents=True, exist_ok=True)
    for c in COMPROBANTES:
        comprobante(salida / f"{c['folio']}.pdf", c)
    print(f"{len(COMPROBANTES)} comprobantes en {salida}")
