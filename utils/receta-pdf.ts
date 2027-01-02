// utils/generarPdfReceta.ts (o el nombre real de tu archivo)
import type { Receta } from '@/types/receta';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';
import { formatearPrecio } from '@/data/recetas';
import { formatearCantidad } from '@/utils/escalarReceta';

type IngredienteEscalado = {
  id: string;
  cantidad: number;
  unidad: string;
};

export type ModoPdf = 'compartir' | 'imprimir';

type DatosPdfReceta = {
  receta: Receta;
  ingredientes: IngredienteEscalado[];
  porciones: number;
  costoTotal: number;
  costoPorPorcion: number;
  imagenBase64?: string;
  logoBase64?: string;
  /** 'compartir' = azul elegante (WhatsApp) · 'imprimir' = fondo blanco */
  modo?: ModoPdf;
};

function escaparHtml(valor: unknown): string {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}



// ======================================================
// 🎨 PALETAS (AZUL ELEGANTE vs IMPRESIÓN BLANCA)
// ======================================================

function generarCss(modo: ModoPdf): string {
  const impresion = modo === 'imprimir';

  const p = impresion
    ? {
        bg: '#ffffff',
        card: '#ffffff',
        cardBorder: '#e5e7eb',
        text: '#1f2937',
        textSoft: '#4b5563',
        muted: '#6b7280',
        accent: '#b45309',
        accentSoft: '#92400e',
        statBg: '#f9fafb',
        statBorder: '#e5e7eb',
        tableHead: '#f3f4f6',
        tableBorder: '#e5e7eb',
        rowBorder: '#e5e7eb',
        detailBg: '#f9fafb',
        detailText: '#374151',
        green: '#15803d',
        red: '#b91c1c',
        blue: '#1d4ed8',
        footerBorder: '#e5e7eb',
        h1: '#111827',
        h2: '#b45309',
        h3: '#1f2937',
        badgeBg: '#fef3c7',
        badgeText: '#92400e',
      }
    : {
        bg: '#101321',
        card: '#181d30',
        cardBorder: '#30364b',
        text: '#f1eee7',
        textSoft: '#c1c3cc',
        muted: '#9296a5',
        accent: '#d6b66b',
        accentSoft: '#f1d99b',
        statBg: '#20263b',
        statBorder: '#343b53',
        tableHead: '#292f45',
        tableBorder: '#343b53',
        rowBorder: '#30364a',
        detailBg: '#242a3e',
        detailText: '#e0e0e4',
        green: '#9bc6a0',
        red: '#e99b91',
        blue: '#9bc6e4',
        footerBorder: '#343b53',
        h1: '#f7f2e8',
        h2: '#d6b66b',
        h3: '#f2e8d2',
        badgeBg: '#2b2318',
        badgeText: '#f1d99b',
      };

  return `
    @page {
      size: A4;
      margin: 11mm 12mm;
      background: ${p.bg};
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    html, body {
      margin: 0;
      padding: 0;
      background: ${p.bg};
      color: ${p.text};
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11px;
      line-height: 1.5;
    }

    body {
      padding: 0;
    }

   .portada {
        background: ${p.card};
        border: 1px solid ${p.cardBorder};
        border-radius: 14px;
        padding: 11px 13px;
        text-align: center;
        margin-bottom: 8px;
        page-break-inside: avoid;
        break-inside: avoid;
      }

 .logo {
        display: block;
        width: 88px;
        height: 88px;
        object-fit: contain;
        margin: 0 auto 4px;
      }


    .marca {
        color: ${p.accent};
        font-size: 9px;
        font-weight: bold;
        letter-spacing: 4px;
        margin-bottom: 4px;
      }

     h1 {
        color: ${p.h1};
        font-size: 23px;
        line-height: 1.15;
        margin: 2px 0 4px;
      }


   .descripcion {
        color: ${p.textSoft};
        font-size: 10.5px;
        line-height: 1.4;
        margin: 0 auto 6px;
        max-width: 460px;
      }

  .foto {
        display: block;
        width: 100%;
        height: 320px;
        object-fit: cover;
        border-radius: 10px;
        margin: 6px auto 0;
      }

    .stats {
      display: flex;
      gap: 8px;
      margin: 10px 0 14px;
      page-break-inside: avoid;
      break-inside: avoid;
    }

      .stat {
        flex: 1;
        text-align: center;
        background: ${p.statBg};
        border: 1px solid ${p.statBorder};
        border-radius: 10px;
        padding: 6px 5px;
      }

    .stat strong {
      display: block;
      color: ${p.text};
      font-size: 15px;
      margin-bottom: 3px;
    }

    .stat span {
      color: ${p.accent};
      font-size: 8px;
      font-weight: bold;
      letter-spacing: 1px;
    }

    .bloque {
        margin: 10px 0;
      }
    .bloque-ingredientes {
      page-break-inside: avoid;
      break-inside: avoid;
    }

     h2 {
        color: ${p.h2};
        font-size: 14px;
        letter-spacing: .5px;
        margin: 0 0 6px;
        padding-bottom: 4px;
        border-bottom: 1px solid ${p.rowBorder};
        break-after: avoid;
        page-break-after: avoid;
      }

    h3 {
      color: ${p.h3};
      font-size: 12px;
      margin: 0 0 5px;
    }

    p {
      margin: 5px 0;
    }

    .bloque > p {
      color: ${p.textSoft};
    }

  table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        margin-top: 4px;
        background: ${p.card};
        border: 1px solid ${p.tableBorder};
        border-radius: 8px;
        overflow: hidden;
      }

   thead {
        display: table-header-group;
      }

  th {
  background: ${p.tableHead};
  color: ${p.accent};
  text-align: left;
  font-size: 8.5px;
  letter-spacing: 1px;
  padding: 5px 8px;
  border: none;
  border-left: none;
  border-right: none;
  border-bottom: 1px solid ${p.tableBorder};
}
  th + th {
  border-left: none;
}
td {
        padding: 4.5px 8px;
        border-top: none;
        border-left: none;
        border-right: none;
        border-bottom: 1px solid ${p.rowBorder};
        font-size: 10.5px;
      }

      tbody tr:last-child td {
        border-bottom: none;
      }
    tr {
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .ingrediente-nombre {
      color: ${p.text};
    }

    .indice {
      color: ${p.accent};
      font-size: 9px;
      font-weight: bold;
      margin-right: 7px;
    }

    .cantidad {
      text-align: right;
      color: ${p.accentSoft};
      font-weight: bold;
      white-space: nowrap;
    }

    .paso {
      display: flex;
      gap: 10px;
      margin: 10px 0;
      padding: 10px;
      background: ${p.card};
      border: 1px solid ${p.rowBorder};
      border-radius: 9px;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .paso-numero {
      background: ${p.accent};
      color: ${impresion ? '#ffffff' : '#101321'};
      border-radius: 50%;
      width: 25px;
      height: 25px;
      min-width: 25px;
      text-align: center;
      line-height: 25px;
      font-weight: bold;
      font-size: 11px;
    }

    .paso-contenido {
      flex: 1;
      min-width: 0;
    }

    .paso-contenido > p {
      color: ${p.textSoft};
    }

    .etiqueta {
      font-size: 9px;
      font-weight: bold;
    }

    .tiempo {
      color: ${p.accent} !important;
    }

    .detalle {
      padding: 7px 9px;
      margin-top: 7px;
      border-radius: 6px;
      background: ${p.detailBg};
    }

    .detalle strong {
      display: block;
      font-size: 8px;
      letter-spacing: .8px;
      margin-bottom: 2px;
    }

    .detalle p {
      color: ${p.detailText};
      font-size: 10px;
    }

    .consejo strong,
    .senal strong {
      color: ${p.green};
    }

    .error strong {
      color: ${p.red};
    }

    .rescate strong {
      color: ${p.blue};
    }

    .nota {
      background: ${p.statBg};
      border: 1px solid ${p.statBorder};
      border-left: 3px solid ${p.accent};
      border-radius: 7px;
      padding: 10px;
      margin: 8px 0;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .nota h3 {
      color: ${p.accent};
    }

    .nota p {
      color: ${p.textSoft};
    }

    ul {
      padding-left: 18px;
      margin: 6px 0;
    }

    li {
      color: ${p.textSoft};
      margin-bottom: 5px;
    }

    li strong {
      color: ${p.accentSoft};
    }

    .tarjetas-senales {
      display: flex;
      gap: 7px;
    }

    .tarjetas-senales > div {
      flex: 1;
      background: ${p.statBg};
      border: 1px solid ${p.statBorder};
      border-radius: 8px;
      padding: 9px;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .tarjetas-senales strong {
      color: ${p.accent};
      font-size: 9px;
      letter-spacing: 1px;
    }

    .tarjetas-senales p {
      color: ${p.textSoft};
      font-size: 10px;
    }

    .costos {
      background: ${p.statBg};
      border: 1px solid ${p.statBorder};
      border-radius: 12px;
      padding: 13px;
      margin-top: 16px;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .costos h2 {
      margin-top: 0;
    }

    .costos p {
      color: ${p.textSoft};
    }

    .costo-total {
      color: ${p.accent} !important;
      font-size: 23px;
      font-weight: bold;
      margin: 5px 0;
    }

    .costo-porcion {
      color: ${p.text} !important;
      font-size: 11px;
    }

    .footer {
      text-align: center;
      color: ${p.muted};
      border-top: 1px solid ${p.footerBorder};
      margin-top: 17px;
      padding-top: 9px;
      font-size: 9px;
    }

    .footer strong {
      color: ${p.accent};
      letter-spacing: 1px;
    }

    .badge-porcion {
      display: inline-block;
      background: ${p.badgeBg};
      color: ${p.badgeText};
      font-size: 9px;
      font-weight: bold;
      padding: 3px 8px;
      border-radius: 999px;
      margin-bottom: 6px;
    }

    @media print {
      html, body {
        background: ${p.bg} !important;
      }

      .portada,
      .stats,
      .paso,
      .nota,
      .costos,
      .tarjetas-senales,
      table {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
    }
  `;
}

// ======================================================
// 📄 GENERAR HTML COMPLETO
// ======================================================

export function generarPdfRecetaCompleta({
  receta,
  ingredientes,
  porciones,
  costoTotal,
  costoPorPorcion,
  imagenBase64,
  logoBase64,
  modo = 'compartir',
}: DatosPdfReceta): string {
  const nombreIngrediente = (id: string) =>
    obtenerIngrediente(id)?.nombre ?? id;

  const listaIngredientes = ingredientes
    .map((item, index) => {
   const cantidadTexto = formatearCantidad(item.cantidad, item.unidad);

      return `
        <tr>
          <td class="ingrediente-nombre">
            <span class="indice">${String(index + 1).padStart(2, '0')}</span>
            ${escaparHtml(nombreIngrediente(item.id))}
          </td>
          <td class="cantidad">
            ${escaparHtml(cantidadTexto)}
          </td>
        </tr>
      `;
    })
    .join('');

  const pasos = receta.pasos
    .map(
      (paso) => `
      <section class="paso">
        <div class="paso-numero">${escaparHtml(paso.numero)}</div>
        <div class="paso-contenido">
          <h3>${escaparHtml(paso.titulo)}</h3>
          <p>${escaparHtml(paso.descripcion)}</p>
          ${paso.tiempo ? `<p class="etiqueta tiempo">⏱ ${escaparHtml(paso.tiempo)}</p>` : ''}
          ${paso.consejo ? `<div class="detalle consejo"><strong>CONSEJO DEL CHEF</strong><p>${escaparHtml(paso.consejo)}</p></div>` : ''}
          ${paso.señalCorrecta ? `<div class="detalle senal"><strong>SEÑAL DE ÉXITO</strong><p>${escaparHtml(paso.señalCorrecta)}</p></div>` : ''}
          ${paso.errorEvitar ? `<div class="detalle error"><strong>EVITA ESTO</strong><p>${escaparHtml(paso.errorEvitar)}</p></div>` : ''}
          ${paso.rescate ? `<div class="detalle rescate"><strong>SI ALGO SALE MAL</strong><p>${escaparHtml(paso.rescate)}</p></div>` : ''}
        </div>
      </section>
    `,
    )
    .join('');

  const sustituciones = (receta.sustituciones ?? [])
    .map(
      (item) => `
      <li>
        <strong>${escaparHtml(nombreIngrediente(item.falta))}</strong>
        <span>${escaparHtml(item.reemplazo)}</span>
      </li>
    `,
    )
    .join('');

  const rescates = (receta.rescates ?? [])
    .map(
      (item) => `
      <li>
        <strong>${escaparHtml(item.problema)}</strong>
        <span>${escaparHtml(item.solucion)}</span>
      </li>
    `,
    )
    .join('');

  const historia = receta.historiaChef
    ? `<section class="bloque"><h2>Historia de la receta</h2><p>${escaparHtml(receta.historiaChef)}</p></section>`
    : '';

  const aprendizajes = receta.aprendizajes?.length
    ? `<section class="bloque"><h2>Lo que aprenderás</h2><ul>${receta.aprendizajes.map((item) => `<li>${escaparHtml(item)}</li>`).join('')}</ul></section>`
    : '';

  const notas = [
    receta.tip ? ['Consejo del Chef Luna', receta.tip] : null,
    receta.trucoChef ? ['Truco del chef', receta.trucoChef] : null,
    receta.ahorro ? ['Consejo de ahorro', receta.ahorro] : null,
    receta.errorComun ? ['Error común', receta.errorComun] : null,
    receta.chefFinal ? ['Mensaje final', receta.chefFinal] : null,
  ].filter((item): item is [string, string] => item !== null);

  const notasHtml = notas
    .map(
      ([titulo, contenido]) => `
      <div class="nota">
        <h3>${escaparHtml(titulo)}</h3>
        <p>${escaparHtml(contenido)}</p>
      </div>
    `,
    )
    .join('');

  const senales = receta.señalesExito
    ? `
      <section class="bloque">
        <h2>Cómo reconocer una preparación correcta</h2>
        <div class="tarjetas-senales">
          <div><strong>VISTA</strong><p>${escaparHtml(receta.señalesExito.vista)}</p></div>
          <div><strong>AROMA</strong><p>${escaparHtml(receta.señalesExito.olor)}</p></div>
          <div><strong>TEXTURA</strong><p>${escaparHtml(receta.señalesExito.textura)}</p></div>
        </div>
      </section>
    `
    : '';

  return `
  <!DOCTYPE html>
  <html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <style>
      ${generarCss(modo)}
    </style>
  </head>

  <body>
    <header class="portada">
      ${logoBase64 ? `<img class="logo" src="${logoBase64}" />` : ''}

      <div class="marca">CHEF LUNA</div>

      <h1>${escaparHtml(receta.titulo)}</h1>

      <p class="descripcion">
        ${escaparHtml(receta.descripcion)}
      </p>

      ${imagenBase64 ? `<img class="foto" src="${imagenBase64}" />` : ''}
    </header>

    <div class="stats">
      <div class="stat">
        <strong>${escaparHtml(porciones)}</strong>
        <span>PORCIONES</span>
      </div>

      <div class="stat">
        <strong>${escaparHtml(receta.tiempoMinutos)} min</strong>
        <span>TIEMPO</span>
      </div>

      <div class="stat">
        <strong>${escaparHtml(receta.dificultad)}</strong>
        <span>DIFICULTAD</span>
      </div>
    </div>

    ${receta.chefInicio ? `
      <section class="bloque">
        <h2>Antes de comenzar</h2>
        <p>${escaparHtml(receta.chefInicio)}</p>
      </section>
    ` : ''}

    ${receta.identidadRegional ? `
      <section class="bloque">
        <h2>Identidad culinaria</h2>
        <p><strong>Cocina:</strong> ${escaparHtml(receta.cocina)}</p>
        <p><strong>Región:</strong> ${escaparHtml(receta.identidadRegional.region)}</p>
        <p><strong>Origen:</strong> ${escaparHtml(receta.identidadRegional.estadoOrigen)}</p>
        ${receta.identidadRegional.tradicion ? `<p><strong>Tradición:</strong> ${escaparHtml(receta.identidadRegional.tradicion)}</p>` : ''}
      </section>
    ` : ''}

    <section class="bloque bloque-ingredientes">
      <h2>Ingredientes</h2>

      <table>
        <thead>
          <tr>
            <th>INGREDIENTE</th>
            <th class="cantidad">CANTIDAD</th>
          </tr>
        </thead>

        <tbody>
          ${listaIngredientes}
        </tbody>
      </table>
    </section>

    <section class="bloque">
      <h2>Preparación paso a paso</h2>
      ${pasos}
    </section>

    ${historia}
    ${aprendizajes}

    ${notasHtml ? `
      <section class="bloque">
        <h2>Consejos del Chef Luna</h2>
        ${notasHtml}
      </section>
    ` : ''}

    ${senales}

    ${sustituciones ? `
      <section class="bloque">
        <h2>Sustituciones</h2>
        <ul>${sustituciones}</ul>
      </section>
    ` : ''}

    ${rescates ? `
      <section class="bloque">
        <h2>Cómo resolver problemas</h2>
        <ul>${rescates}</ul>
      </section>
    ` : ''}

    <section class="costos">
      <h2>Costeo estimado</h2>

      <p>Valor de la receta para ${escaparHtml(porciones)} porciones:</p>

      <p class="costo-total">
        ${escaparHtml(formatearPrecio(costoTotal))}
      </p>

      <p class="costo-porcion">
        Costo por porción:
        <strong>${escaparHtml(formatearPrecio(costoPorPorcion))}</strong>
      </p>
    </section>

    <div class="footer">
      <strong>CHEF LUNA</strong>
      <p>Aprende, cocina y perfecciona tu técnica.</p>
      Tu escuela de cocina digital.
    </div>
  </body>
  </html>
  `;
}