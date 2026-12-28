# La Javi Paz

En hemsida på spanska byggd med React, TypeScript och vanlig CSS. Vite används för
utvecklingsserver och produktionsbygge.

## Struktur

- `frontend/index.html`: HTML-ingång.
- `frontend/src/main.tsx`: startar React.
- `frontend/src/main.tsx`: personlig startsida.
- `frontend/src/pages/App.tsx`: startsida för bildrådgivning på `/asesoria/`.
- `frontend/src/styles.css`: responsiv design.
- `backend/`: lokal Express-server i TypeScript, fristående från webbplatsen.

## Öppna sidan

```sh
npm --prefix frontend install
npm run dev
```

Öppna adressen som Vite visar i terminalen.

Kör kommandona från projektets rot (`lajavipaz`).

`npm run build` skapar produktionsfiler i `frontend/dist`.
`npm run preview` visar det färdiga bygget lokalt.

## Innehåll

Texter, fem tjänster, grundarens historia och kontaktuppgifter utgår från
https://javiera-paz.lovable.app/ och har bearbetats för denna sida.
Kontaktknappar och Empecemos öppnar ett formulär i en dialog. Formuläret
öppnar besökarens e-postprogram med mottagare, ämne och meddelande förifyllda.
Besökaren skickar själv meddelandet från sin e-postapp. Ingen server krävs.
Bokningssystem och betalningar är ännu inte implementerade.

## Fotografier

Användarens fotografier finns i `frontend/public/img/`. Ett urval används
på sidan: i heron, collaget, tjänsterna och grundarens porträtt.
Webbkopiorna har en längsta sida på 1600 pixlar för snabbare laddning.
Originalen i Downloads har inte ändrats. Inga bilder från referenshemsidan används.

## Sidor

- `/`: startsida.
- `/testimonios/`: omdömet från Selena Malvenda från Javis webbplats.
- `/metodo/`: Javis metod med samtal, analys och uppbyggnad.
- `/servicios/`: tjänster och kontakt för varje rådgivning.
- `/mi-historia/`: separat sida om Javiera, med egen HTML-ingång och metadata.

Vite bygger sidorna utan routerpaket.

## Fotos adicionales disponibles

- `DSC02626.jpg`: notas y planificación de una asesoría.
- `DSC02566.jpg`: selección de prendas en el armario.
- `DSC02494.jpg`: rueda de color y materiales de colorimetría.
- `DSC02443.jpg`: Javi y una clienta con una muestra de color.
- `DSC02401.jpg`: selección de accesorios frente al espejo.
- `DSC02364.jpg`: acompañamiento en la elección de gafas.

Estas seis fotos están guardadas para futuras secciones.

## Blog

El blog está oculto en el menú y excluido de la compilación pública. Se puede revisar en desarrollo en `/blog/`. Para reincorporarlo, cambia `blogEnabled` en `frontend/src/features.ts` a `true` y vuelve a compilar.

`/blog/` visar en tidningsliknande sida med kategorifilter. Artiklar öppnas via
`/blog/?articulo=<slug>`. Fyra redaktionella utkast finns i
`frontend/src/data/articles.ts` för granskning före publicering.

## GitHub Pages

El workflow `.github/workflows/pages.yml` publica las páginas habilitadas al hacer push
a `main`. En GitHub, selecciona Settings → Pages → Source → GitHub Actions.
El proyecto usa Flexbox para sus distribuciones y conserva el formulario por correo.

Para comprobar una publicación bajo el nombre del repositorio:

```sh
SITE_BASE_PATH=/lajavipaz/ npm run build
```

## Desarrollo con TypeScript

Usa Node.js 22.13 o posterior. Ejecuta desde la raíz del proyecto

```sh
npm ci --prefix frontend
npm ci --prefix backend
npm run typecheck
```

- `npm run dev` inicia Vite. Las páginas están en `frontend/src/pages` y los componentes compartidos en `frontend/src/components`.
- `npm run dev:backend` inicia el [backend local](backend/README.md) en otra terminal si lo necesitas.
- `npm run build` valida y compila el frontend para GitHub Pages.
- `npm run build:backend` compila el servidor por separado.
