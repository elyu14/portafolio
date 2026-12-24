"""Lee una carpeta de comprobantes de transferencia en PDF y los concentra en un Excel.

Uso: python pdf_a_excel.py <carpeta_pdfs> <salida.xlsx>

Para cada PDF extrae folio, fecha, beneficiario, banco, concepto, referencia,
clave de rastreo e importe. Los que no se pueden leer quedan en una hoja de
"Revisar" con el motivo, en vez de detener todo el proceso.
"""
import re
import sys
from datetime import datetime
from pathlib import Path

import pdfplumber
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

CAMPOS = {
    "Folio": r"Folio:\s*(\S+)",
    "Fecha": r"Fecha de operación\s+(\d{2}/\d{2}/\d{4})",
    "Beneficiario": r"Beneficiario\s+(.+)",
    "Banco destino": r"Banco destino\s+(.+)",
    "Cuenta destino": r"Cuenta de destino\s+(.+)",
    "Concepto": r"Concepto de pago\s+(.+)",
    "Referencia": r"Referencia numérica\s+(\d+)",
    "Clave de rastreo": r"Clave de rastreo\s+(\S+)",
    # El monto puede salir antes o después de su etiqueta según cómo se dibujó el PDF
    "Importe": r"\$([\d,]+\.\d{2})\s*MXN",
}


def leer_comprobante(ruta: Path) -> dict:
    with pdfplumber.open(ruta) as pdf:
        texto = "\n".join(p.extract_text() or "" for p in pdf.pages)
    fila = {"Archivo": ruta.name}
    faltan = []
    for campo, patron in CAMPOS.items():
        m = re.search(patron, texto)
        if m:
            fila[campo] = m.group(1).strip()
        else:
            faltan.append(campo)
    if faltan:
        raise ValueError("no se encontró: " + ", ".join(faltan))
    fila["Fecha"] = datetime.strptime(fila["Fecha"], "%d/%m/%Y").date()
    fila["Importe"] = float(fila["Importe"].replace(",", ""))
    return fila


def escribir_excel(filas: list[dict], errores: list[tuple], salida: Path) -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "Transferencias"
    columnas = ["Fecha", "Folio", "Beneficiario", "Banco destino", "Cuenta destino",
                "Concepto", "Referencia", "Clave de rastreo", "Importe", "Archivo"]

    azul = PatternFill("solid", fgColor="1F4E79")
    borde = Border(bottom=Side(style="thin", color="D0D7E2"))
    ws.append(["Concentrado de transferencias · diciembre 2026 (datos de demostración)"])
    ws["A1"].font = Font(bold=True, size=14, color="1F4E79")
    ws.append([])
    ws.append(columnas)
    for celda in ws[3]:
        celda.font = Font(bold=True, color="FFFFFF")
        celda.fill = azul
        celda.alignment = Alignment(horizontal="center", vertical="center")
    ws.row_dimensions[3].height = 22

    for f in sorted(filas, key=lambda f: f["Fecha"]):
        ws.append([f[c] for c in columnas])
        for celda in ws[ws.max_row]:
            celda.border = borde
        ws.cell(ws.max_row, 1).number_format = "DD/MM/YYYY"
        ws.cell(ws.max_row, 9).number_format = '"$"#,##0.00'

    total = ws.max_row + 1
    ws.cell(total, 8, "Total").font = Font(bold=True)
    ws.cell(total, 9, f"=SUM(I4:I{total - 1})").font = Font(bold=True)
    ws.cell(total, 9).number_format = '"$"#,##0.00'
    ws.cell(total, 9).fill = PatternFill("solid", fgColor="E8F0FB")

    anchos = [12, 18, 32, 20, 16, 30, 11, 22, 14, 22]
    for i, a in enumerate(anchos, 1):
        ws.column_dimensions[get_column_letter(i)].width = a
    ws.freeze_panes = "A4"
    ws.auto_filter.ref = f"A3:{get_column_letter(len(columnas))}{total - 1}"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.sheet_properties.pageSetUpPr.fitToPage = True

    if errores:
        wr = wb.create_sheet("Revisar")
        wr.append(["Archivo", "Motivo"])
        for archivo, motivo in errores:
            wr.append([archivo, motivo])
    wb.save(salida)


if __name__ == "__main__":
    carpeta = Path(sys.argv[1])
    salida = Path(sys.argv[2])
    filas, errores = [], []
    for pdf in sorted(carpeta.glob("*.pdf")):
        try:
            filas.append(leer_comprobante(pdf))
        except Exception as e:  # un PDF dañado no detiene el resto
            errores.append((pdf.name, str(e)))
    escribir_excel(filas, errores, salida)
    print(f"{len(filas)} comprobantes procesados, {len(errores)} para revisar -> {salida}")
