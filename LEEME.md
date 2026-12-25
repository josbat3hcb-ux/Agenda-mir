# Agenda MIR: aplicación instalable para iPad

## Archivos (todos juntos, en la misma carpeta)

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La aplicación (tu HTML, con el diseño nuevo) |
| `manifest.webmanifest` | Nombre, icono, colores, orientación y modo `standalone` |
| `service-worker.js` | Funcionamiento sin conexión y actualizaciones |
| `icon-192.png`, `icon-512.png` | Iconos |
| `icon-maskable-192.png`, `icon-maskable-512.png` | Iconos adaptables |
| `apple-touch-icon.png` | Icono en la pantalla de inicio del iPad |

`LEEME.md` son estas instrucciones; no hace falta subirlo.

## Antes de nada: guarda tus datos actuales
Si ya tienes datos en la versión anterior, entra en **Ajustes → Exportar JSON** y guarda el archivo en Archivos. La aplicación instalada empieza vacía.

## 1. Alojar con HTTPS
No funciona abriendo el archivo directamente: hace falta una dirección `https://`.

**Opción A: GitHub Pages (gratis)**
1. Crea una cuenta en github.com y un repositorio **público**, por ejemplo `agenda-mir`.
2. Pulsa **Add file → Upload files**, sube los 8 archivos sueltos (no el ZIP) y confirma con **Commit changes**.
3. **Settings → Pages → Build and deployment**: *Deploy from a branch*, rama `main`, carpeta `/ (root)`, **Save**.
4. En unos minutos tendrás `https://TU-USUARIO.github.io/agenda-mir/`.

**Opción B: Netlify**
1. En un ordenador, descomprime el ZIP.
2. Arrastra la carpeta `agenda-mir` a app.netlify.com/drop.
3. Crea una cuenta y reclama el sitio para que no caduque.

Se publica solo el código de la aplicación. Tus datos académicos se quedan en el iPad.

## 2. Instalar en el iPad
1. Abre la dirección en **Safari** y espera a que cargue, con conexión.
2. Toca **Compartir** (cuadrado con flecha).
3. Elige **Añadir a pantalla de inicio** (si no aparece, baja en la lista o mira en «Ver más»).
4. Deja activado **Abrir como app web**, si aparece, y toca **Añadir**.
5. Abre **Agenda MIR** desde el icono, con conexión, la primera vez.
6. Si tenías datos: **Ajustes → Importar JSON**. Hazlo en la app instalada, no en Safari, porque guardan los datos por separado.

## 3. Comprobación en tu iPad (2 minutos)
- [ ] Se abre sin la barra de Safari y **Ajustes** dice «aplicación instalada».
- [ ] **Ajustes** dice «Sin conexión: preparada».
- [ ] Crea una actividad de prueba.
- [ ] Activa el modo avión.
- [ ] Cierra la app (desliza hacia arriba en el selector de apps) y ábrela de nuevo.
- [ ] La app se abre y la actividad sigue ahí.
- [ ] Gira el iPad: en horizontal el menú va a la izquierda; en vertical, abajo.
- [ ] **Exportar JSON** abre la hoja para guardar en Archivos.

## 4. Actualizar sin perder datos
1. Sustituye los archivos en el mismo alojamiento y **la misma dirección**.
2. En `service-worker.js`, sube el número: `const VERSION = '1.0.1';`
3. Abre la app con conexión y toca **Actualizar** en el aviso.

El service worker solo renueva los archivos de la aplicación; no toca la base de datos (IndexedDB).

## Precauciones
- **Borrar la app de la pantalla de inicio o los datos de sitios web de Safari puede borrar tus datos.**
- Si cambias de dirección web, la app empieza vacía: exporta antes e importa después.
- No hay sincronización entre dispositivos en esta versión. Para pasar datos, usa exportar e importar.
- Exporta una copia cada semana.
