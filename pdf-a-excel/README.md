# PDF a Excel

Convierte una carpeta de comprobantes de transferencia en PDF en un Excel concentrado.

> Todos los comprobantes de `ejemplo/` son **inventados**: el banco, las empresas, las cuentas y las
> claves de rastreo son ficticios.

## Uso

```bash
pip install -r requirements.txt

# 1. (Opcional) generar comprobantes de prueba
python generar_comprobantes.py ejemplo/comprobantes

# 2. Convertirlos a Excel
python pdf_a_excel.py ejemplo/comprobantes ejemplo/concentrado_transferencias.xlsx
```

## Qué hace

- Extrae de cada PDF: folio, fecha, beneficiario, banco, cuenta (enmascarada), concepto, referencia,
  clave de rastreo e importe.
- Ordena por fecha, da formato de moneda y deja el total como fórmula de Excel.
- Congela el encabezado y agrega filtros.
- Si un PDF no trae algún dato, lo manda a la hoja «Revisar» con el motivo y sigue con los demás.

| Comprobante (entrada) | Excel (salida) |
|---|---|
| ![Comprobante](capturas/02-comprobante-ejemplo.png) | ![Excel](capturas/03-resultado-excel.png) |
