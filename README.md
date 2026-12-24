<div align="center">

<img src="assets/banner.png" alt="Portafolio: software que resuelve" width="100%">

<br>

**🌐 [Ver el portafolio como página web](https://elyu14.github.io/portafolio/)**

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![C++](https://img.shields.io/badge/C++%20embebido-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Microsoft](https://img.shields.io/badge/Entra%20ID%20·%20Power%20Automate-0078D4?style=for-the-badge&logo=microsoft&logoColor=white)

</div>

<br>

| | Proyecto | En una línea |
|:-:|---|---|
| 🚀 | [**ASTRA Rocketry**](#-astra-rocketry) | Telemetría en vivo de un cohete real: del radio LoRa al navegador, con repetición en 3D |
| 🛡️ | [**AEGIS**](#️-aegis--ciberseguridad-con-ia) | Guardián de ciberseguridad con IA: honeytokens, riesgos de agentes de IA y SOC autónomo |
| 🛒 | [**Tienda para colaboradores**](#-tienda-para-colaboradores) | E-commerce interno con pagos Clip, inventario por almacén y roles |
| 📱 | [**Alia**](#-alia) | Mi app todo en uno de salud, gym, nutrición y agenda, con IA y modo sin internet |
| ✍️ | [**Evaluación de desempeño**](#️-evaluación-de-desempeño) | Evaluaciones por fases con doble firma, rechazos con motivo e historial |
| 📄 | [**PDF a Excel**](#-automatización-pdf-a-excel) | Una carpeta de comprobantes PDF convertida en un Excel listo en segundos |

> Los sistemas hechos para empresas se muestran **con datos de prueba**: nombres, productos y cifras son
> inventados, y no se publica su código ni información de la empresa.

---

## 🚀 ASTRA Rocketry

<a href="https://astra-rocketry.vercel.app"><img src="assets/cover-astra.png" alt="ASTRA Rocketry" width="100%"></a>

**🔗 [astra-rocketry.vercel.app](https://astra-rocketry.vercel.app)** · Next.js · TypeScript · Three.js · Supabase Realtime · C++ (RP2040 + LoRa 433 MHz)

Sitio y telemetría del equipo representativo de cohetería de la Universidad Iberoamericana.

- 📡 **Estación terrena propia:** una placa RP2040 con radio LoRa recibe los paquetes del cohete, valida la trama y la manda por USB al navegador, que la retransmite en vivo a cualquiera con Supabase Realtime.
- 🏜️ **Hecho para el desierto:** sin internet la estación graba todo en el navegador y lo sube al reconectar.
- 🎬 **Repetición del vuelo:** línea de tiempo arrastrable, actitud del cohete en 3D, fases del vuelo y reconstrucción física de los tramos sin señal, siempre marcados como estimados.
- ✅ **Probado en un vuelo real** en Laguna Salada, Baja California, en octubre de 2026.

<details>
<summary><b>Ver más capturas</b></summary>
<br>

| Inicio | Vuelos |
|---|---|
| ![Inicio](capturas/astra/01-inicio-escritorio.png) | ![Vuelos](capturas/astra/04-vuelos-escritorio.png) |

</details>

---

## 🛡️ AEGIS · ciberseguridad con IA

<a href="https://github.com/elyu14/aegis"><img src="assets/cover-aegis.png" alt="AEGIS" width="100%"></a>

**🔗 [Código en GitHub](https://github.com/elyu14/aegis)** · Python · Claude u Ollama · MITRE ATT&CK · CycloneDX

- 🍯 **Honeytokens:** archivos trampa (claves falsas, documentos que «llaman a casa», notas con instrucciones ocultas para agentes de IA) que avisan en cuanto alguien los toca, con el proceso culpable.
- 🤖 **Riesgos de agentes de IA:** audita servidores MCP, detecta *prompt injection* y Unicode oculto, y genera un AI-BOM.
- 🚨 **SOC autónomo:** reglas mapeadas a 28 técnicas de MITRE ATT&CK, clasificación con IA y respuesta con niveles de autonomía.
- 🔒 **Privacidad primero:** todo lo que va a un modelo en la nube se redacta antes; sin IA funciona en modo reglas.

---

## 📱 Alia

<img src="capturas/alia/portada.png" alt="Alia" width="100%">

Expo · React Native · TypeScript · SQLite · Supabase · Gemini · Health Connect

- 🍽️ **Nutrición:** anillo de calorías y macros, escáner de códigos de barras y foto de la comida analizada con IA.
- ✨ **Asistente IA:** recetas con lo que hay en la despensa y plan semanal de comidas con lista del súper y running.
- 🏋️ **Gym:** rutinas, sesiones guiadas y búsqueda de ejercicios en español.
- ⌚ **Salud:** conectada al reloj por Health Connect; funciona sin internet y sincroniza con Supabase al volver.

| Inicio | Nutrición | Gym | Asistente IA |
|---|---|---|---|
| ![](capturas/alia/01-inicio.png) | ![](capturas/alia/02-nutricion.png) | ![](capturas/alia/03-gym.png) | ![](capturas/alia/04-asistente-ia.png) |

<sub>Capturas de mi propio uso; los datos personales de salud están ocultos.</sub>

---

## 🛒 Tienda para colaboradores

<img src="assets/cover-tienda.png" alt="Tienda para colaboradores" width="100%">

PHP · PostgreSQL · JavaScript · Microsoft Entra ID · Clip · Power Automate

- 🛍️ **Catálogo y carrito** con apartado temporal del inventario mientras se paga y tope mensual por persona.
- 💳 **Pagos con Clip** en el mismo dispositivo o con QR; un webhook confirma el pago y una tarea programada concilia los pendientes.
- 📦 **Inventario por almacén**, lotes, mermas con aprobación, cupones y solicitudes internas.
- 👥 **Roles:** cliente, administrador de productos, de almacén, de descuentos y superadministrador.

<details>
<summary><b>Ver más capturas</b></summary>
<br>

| Carrito | Inventario |
|---|---|
| ![Carrito](capturas/tienda/02-carrito.png) | ![Inventario](capturas/tienda/03-inventario.png) |

![Usuarios y roles](capturas/tienda/04-usuarios-roles.png)

<sub>Entorno local con datos de prueba.</sub>
</details>

---

## ✍️ Evaluación de desempeño

<img src="assets/cover-evaluaciones.png" alt="Evaluación de desempeño" width="100%">

PHP · PostgreSQL · JavaScript · Microsoft Entra ID · Power Automate

- 🔁 **Cinco fases:** definición de objetivos, tres revisiones de avance y cierre de cumplimiento.
- ✍️ **Doble firma:** cada fase avanza solo cuando firman evaluador y colaborador; quien no está de acuerdo rechaza con motivo y la fase se reabre.
- 🔔 Al firmar se bloquean los campos, se avisa por correo y todo queda en un historial.

<details>
<summary><b>Ver más capturas</b></summary>
<br>

![Tablero](capturas/evaluaciones/02-tablero.png)

<sub>Entorno local con personas y objetivos inventados.</sub>
</details>

---

## 📄 Automatización PDF a Excel

<img src="assets/cover-pdf-a-excel.png" alt="PDF a Excel" width="100%">

Python · pdfplumber · openpyxl · **[ver el código](pdf-a-excel/)**

Lee una carpeta de comprobantes de transferencia y genera un Excel con una fila por comprobante, formato de
moneda y el total con fórmula. Los PDF que no puede leer van a una hoja «Revisar» con el motivo, sin detener
el proceso. Incluye comprobantes de ejemplo **ficticios** para probarlo.

---

<div align="center">

### ¿Tienes un proyecto parecido?

**📩 [04elyu1@gmail.com](mailto:04elyu1@gmail.com)**

</div>
