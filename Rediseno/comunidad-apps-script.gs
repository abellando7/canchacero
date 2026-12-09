/**
 * Cancha Cero · Comunidad · guarda los datos del formulario de compra
 * 1. Planilla nueva en Google Sheets → Extensiones → Apps Script → pegar esto.
 * 2. Implementar → Nueva implementación → Aplicación web
 *    Ejecutar como: yo · Quién tiene acceso: cualquier usuario.
 * 3. Copiar la URL /exec y pegarla en js/cc.js → endpoint.
 * Una fila por persona (por id). La landing la crea con estado "fue al pago"
 * y la página de gracias la actualiza a "pagó".
 * Para cruzar con Stripe: el id llega a Stripe como client_reference_id.
 */
const HOJA = "Comunidad";
const COLS = ["fecha","id","nombre","apellido","email","celular","estado","pago","origen"];

function doPost(e){
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try{
    const d = JSON.parse(e.postData.contents || "{}");
    if(!d.id) return out({ok:false});
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(HOJA) || ss.insertSheet(HOJA);
    if(sh.getLastRow() === 0){ sh.appendRow(COLS); sh.setFrozenRows(1); }
    const row = COLS.map(k => d[k] == null ? "" : String(d[k]).slice(0, 300));
    const ids = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues().flat() : [];
    const i = ids.indexOf(d.id);
    if(i >= 0) sh.getRange(i + 2, 1, 1, COLS.length).setValues([row]);
    else sh.appendRow(row);
    return out({ok:true});
  } finally { lock.releaseLock(); }
}
function out(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
