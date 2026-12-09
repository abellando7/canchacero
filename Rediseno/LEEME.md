# Cancha Cero · Rediseño web + Comunidad (8/12/2026)

Sitio estático (HTML + CSS + JS, sin WordPress). Se sube la carpeta entera.

```
index.html               Home nueva: noche → cancha de día, marcador 0·15·30·40·GAME
comunidad/index.html     Landing de la comunidad (brief editorial 01–11) + formulario de compra
comunidad/gracias.html   Página de agradecimiento después de pagar
autoobservacion/         Registro de autoobservación (misma versión que en GitHub)
css/cc.css · js/cc.js    Estilos y comportamiento compartidos
img/                     Logos, pelota y 5 fotos de Santi (de la carpeta de Drive)
audio/                   cattaneo.mp3 (fragmento 0:00–2:22, −16 LUFS, loop)
comunidad-apps-script.gs Guarda los datos del formulario en Google Sheets
```

Links y datos editables en `js/cc.js` (CC = Calendly programa, Calendly comunidad, Stripe, WhatsApp, endpoint, música).

## Falta antes de publicar
1. ~~**Música de Cattaneo**~~ ✅ listo: `audio/cattaneo.mp3` (primeros 2:22 del tema hasta el corte natural, fade in/out, −16 LUFS, 128 kbps). Para cambiar el fragmento: reemplazar el archivo con el mismo nombre.
2. **Stripe → página de gracias**: en Stripe, Payment Link "Suscripción Anual Cancha Cero" → Editar → Después del pago → "No mostrar la página de confirmación, redirigir a tu sitio": `https://<dominio>/comunidad/gracias.html`. Sin esto, Stripe muestra su propia confirmación.
3. **Planilla de compradores**: crear la planilla, pegar `comunidad-apps-script.gs`, implementar como app web y pegar la URL /exec en `endpoint` de `js/cc.js`. Cada fila trae nombre, apellido, email, celular y estado ("fue al pago" → "pagó"). El `id` de la fila llega a Stripe como `client_reference_id` para cruzar pagos.
4. **Permisos de testimonios**: los textos salen del grupo de WhatsApp. Pedir permiso antes de publicar a quienes aparecen con nombre: Saúl V., Nico, Daniela, Marcelo, Ricardo, Mariano, Leandro, Lucho (El Prado). El resto va como "Jugador de <país>".
5. **Videos de Vimeo**: están restringidos al dominio canchacero.com.ar. Desde otro dominio (GitHub, vista previa) no se reproducen: habilitar el dominio nuevo en Vimeo → Privacidad → "Dónde se puede insertar".
6. **Fotos grupales** (brief 05 y 08): no había; hoy esas secciones usan países y logros en texto. Si llegan fotos de encuentros o trofeos, se suman.
7. **Hosting**: canchacero.com.ar está en Hostmar (cPanel, WordPress). Para reemplazar el WordPress hace falta acceso a cPanel/FTP (Abel) o apuntar el dominio a GitHub Pages sin tocar los registros de mail (MX).

## Checklist del brief que sigue abierto
Calendario y plataforma de encuentros, grabaciones, invitados y sponsors concretos, propuesta para padres de jugadores en formación.
