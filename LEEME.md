# Cancha Cero · Rediseño web v2 (editorial)

Versión alternativa de la home, basada en la referencia del 9/12 (header naranja con panel crema diagonal y Santi recortado) y en el prototipo experimental v7. La v1 sigue intacta en `../Rediseno/`.

## Qué tiene
- **Header editorial con parallax:** naranja con degradado, panel crema en diagonal, CANCHA / CERO gigante y Santi recortado al centro (`img/santi-recorte.webp`, sacado de la foto original DSC04606 con su raqueta). A la derecha, "The mental game · El espacio donde empieza el cambio." y los números. Al bajar, el titular sube y se desvanece, Santi se mueve más lento y el panel crema cubre la pantalla hasta dejar "Es lo que pasa entre punto y punto.".
- **01 El partido invisible:** el chat de WhatsApp de "Tu cabeza" (los mensajes se eliminan y se van).
- **02 Santiago:** "Juega lo que enseña." Nº1 Ranking +40 Senior con bandera argentina, Embajador Yonex y Rumbo al Mundial Turquía 2027 en rojo con la bandera; CV más chico abajo.
- **Video de presentación** (Vimeo).
- **03 Programa:** 4 tarjetas y una cancha que se recorre semana por semana al bajar (1 a 8).
- **+1.000 jugadores** y países.
- **04 Testimonios:** marcadores reales y videos verticales.
- **05 Comunidad** (link a `comunidad/` y a `autoobservacion/`), CTA final y footer.
- Música de Cattaneo y marcador 0·15·30·40·GAME (se ocultan mientras estás en el header).

## Archivos
```
index.html       home v2
css/v2.css       estilos de la home v2
js/v2.js         header, chat, cancha de 8 semanas, testimonios
js/cc.js         compartido con la v1: links (Calendly, Stripe, WhatsApp), música, marcador, videos
css/cc.css       estilos de comunidad/ y gracias (iguales a la v1)
comunidad/       landing de comunidad + gracias (igual a la v1)
autoobservacion/ registro post-partido
img/ audio/      fotos, logos, pelota, música
```

## Tipografía de esta versión
Barlow Condensed (titulares), Inter (texto) y DM Mono (bajadas), como la referencia. La v1 usa Bebas Neue.

## Pendiente (igual que la v1)
1. Stripe: redirigir después del pago a `/comunidad/gracias.html`.
2. Planilla de compradores: publicar `comunidad-apps-script.gs` y pegar la URL en `js/cc.js` → `endpoint`.
3. Permisos de los testimonios con nombre (Saúl V., Nico y los de la comunidad).
4. Videos de Vimeo: solo se reproducen en canchacero.com.ar.
5. Hosting (Hostmar, Abel).
