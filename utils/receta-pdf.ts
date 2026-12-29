
import type { Receta } from '@/types/receta';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';
import { formatearPrecio } from '@/data/recetas';

type IngredienteEscalado = {
  id: string;
  cantidad: number;
  unidad: string;
};

type DatosPdfReceta = {
  receta: Receta;
  ingredientes: IngredienteEscalado[];
  porciones: number;
  costoTotal: number;
  costoPorPorcion: number;
  imagenBase64?: string;
  logoBase64?: string;
};

function escaparHtml(valor: unknown): string {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function generarPdfRecetaCompleta({
  receta,
  ingredientes,
  porciones,
  costoTotal,
  costoPorPorcion,
  imagenBase64,
  logoBase64,
}: DatosPdfReceta): string {
  const nombreIngrediente = (id: string) =>
    obtenerIngrediente(id)?.nombre ?? id;

  const listaIngredientes = ingredientes.map((item, index) => `
    <tr>
      <td class="ingrediente-nombre">
        <span class="indice">${String(index + 1).padStart(2, '0')}</span>
        ${escaparHtml(nombreIngrediente(item.id))}
      </td>
      <td class="cantidad">
        ${escaparHtml(item.cantidad)} ${escaparHtml(item.unidad)}
      </td>
    </tr>
  `).join('');

  const pasos = receta.pasos.map((paso) => `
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
  `).join('');

  const sustituciones = (receta.sustituciones ?? []).map((item) => `
    <li>
      <strong>${escaparHtml(nombreIngrediente(item.falta))}</strong>
      <span>${escaparHtml(item.reemplazo)}</span>
    </li>
  `).join('');

  const rescates = (receta.rescates ?? []).map((item) => `
    <li>
      <strong>${escaparHtml(item.problema)}</strong>
      <span>${escaparHtml(item.solucion)}</span>
    </li>
  `).join('');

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

  const notasHtml = notas.map(([titulo, contenido]) => `
    <div class="nota">
      <h3>${escaparHtml(titulo)}</h3>
      <p>${escaparHtml(contenido)}</p>
    </div>
  `).join('');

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
      @page {
        size: A4;
        margin: 11mm 12mm;
        background: #101321;
      }

      * {
        box-sizing: border-box;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }

      html, body {
        margin: 0;
        padding: 0;
        background: #101321;
        color: #f1eee7;
        font-family: Arial, Helvetica, sans-serif;
        font-size: 11px;
        line-height: 1.5;
      }

      body {
        padding: 0;
      }

      .portada {
        background: #181d30;
        border: 1px solid #30364b;
        border-radius: 15px;
        padding: 17px;
        text-align: center;
        margin-bottom: 12px;
        page-break-inside: avoid;
      }

      .logo {
        display: block;
        width: 66px;
        height: 66px;
        object-fit: contain;
        margin: 0 auto 7px;
      }

      .marca {
        color: #d6b66b;
        font-size: 10px;
        font-weight: bold;
        letter-spacing: 4px;
        margin-bottom: 7px;
      }

      h1 {
        color: #f7f2e8;
        font-size: 25px;
        line-height: 1.2;
        margin: 5px 0 8px;
      }

      .descripcion {
        color: #c1c3cc;
        font-size: 11px;
        margin: 0 auto 10px;
        max-width: 450px;
      }

      .foto {
        display: block;
        width: 100%;
        height: 205px;
        object-fit: cover;
        border-radius: 10px;
        margin: 10px auto 0;
      }

      .stats {
        display: flex;
        gap: 8px;
        margin: 10px 0 14px;
        page-break-inside: avoid;
      }

      .stat {
        flex: 1;
        text-align: center;
        background: #20263b;
        border: 1px solid #343b53;
        border-radius: 10px;
        padding: 9px 5px;
      }

      .stat strong {
        display: block;
        color: #f5f0e6;
        font-size: 15px;
        margin-bottom: 3px;
      }

      .stat span {
        color: #d6b66b;
        font-size: 8px;
        font-weight: bold;
        letter-spacing: 1px;
      }

      .bloque {
        margin: 15px 0;
      }

      h2 {
        color: #d6b66b;
        font-size: 15px;
        letter-spacing: .5px;
        margin: 0 0 9px;
        padding-bottom: 6px;
        border-bottom: 1px solid #3b4052;
        break-after: avoid;
        page-break-after: avoid;
      }

      h3 {
        color: #f2e8d2;
        font-size: 12px;
        margin: 0 0 5px;
      }

      p {
        margin: 5px 0;
      }

      .bloque > p {
        color: #d1d1d5;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 5px;
        background: #181d30;
        border: 1px solid #343b53;
        border-radius: 8px;
      }

      thead {
        display: table-header-group;
      }

      th {
        background: #292f45;
        color: #d6b66b;
        text-align: left;
        font-size: 9px;
        letter-spacing: 1px;
      }

      th, td {
        padding: 7px 9px;
        border-bottom: 1px solid #30364a;
      }

      tr {
        page-break-inside: avoid;
        break-inside: avoid;
      }

      .ingrediente-nombre {
        color: #eeeae1;
      }

      .indice {
        color: #d6b66b;
        font-size: 9px;
        font-weight: bold;
        margin-right: 7px;
      }

      .cantidad {
        text-align: right;
        color: #f1d99b;
        font-weight: bold;
        white-space: nowrap;
      }

      .paso {
        display: flex;
        gap: 10px;
        margin: 10px 0;
        padding: 10px;
        background: #181d30;
        border: 1px solid #30364a;
        border-radius: 9px;
        page-break-inside: avoid;
        break-inside: avoid;
      }

      .paso-numero {
        background: #d6b66b;
        color: #101321;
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
        color: #d1d1d8;
      }

      .etiqueta {
        font-size: 9px;
        font-weight: bold;
      }

      .tiempo {
        color: #d6b66b !important;
      }

      .detalle {
        padding: 7px 9px;
        margin-top: 7px;
        border-radius: 6px;
        background: #242a3e;
      }

      .detalle strong {
        display: block;
        font-size: 8px;
        letter-spacing: .8px;
        margin-bottom: 2px;
      }

      .detalle p {
        color: #e0e0e4;
        font-size: 10px;
      }

      .consejo strong,
      .senal strong {
        color: #9bc6a0;
      }

      .error strong {
        color: #e99b91;
      }

      .rescate strong {
        color: #9bc6e4;
      }

      .nota {
        background: #20263b;
        border: 1px solid #343b53;
        border-left: 3px solid #d6b66b;
        border-radius: 7px;
        padding: 10px;
        margin: 8px 0;
        page-break-inside: avoid;
        break-inside: avoid;
      }

      .nota h3 {
        color: #d6b66b;
      }

      .nota p {
        color: #d1d1d8;
      }

      ul {
        padding-left: 18px;
        margin: 6px 0;
      }

      li {
        color: #d5d5dc;
        margin-bottom: 5px;
      }

      li strong {
        color: #e5cb8c;
      }

      .tarjetas-senales {
        display: flex;
        gap: 7px;
      }

      .tarjetas-senales > div {
        flex: 1;
        background: #20263b;
        border: 1px solid #343b53;
        border-radius: 8px;
        padding: 9px;
        page-break-inside: avoid;
      }

      .tarjetas-senales strong {
        color: #d6b66b;
        font-size: 9px;
        letter-spacing: 1px;
      }

      .tarjetas-senales p {
        color: #d1d1d8;
        font-size: 10px;
      }

      .costos {
        background: #20263b;
        border: 1px solid #454b60;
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
        color: #d1d1d8;
      }

      .costo-total {
        color: #d6b66b !important;
        font-size: 23px;
        font-weight: bold;
        margin: 5px 0;
      }

      .costo-porcion {
        color: #f1eee7 !important;
        font-size: 11px;
      }

      .footer {
        text-align: center;
        color: #9296a5;
        border-top: 1px solid #343b53;
        margin-top: 17px;
        padding-top: 9px;
        font-size: 9px;
      }

      .footer strong {
        color: #d6b66b;
        letter-spacing: 1px;
      }

      @media print {
        html, body {
          background: #101321 !important;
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

    <section class="bloque">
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
