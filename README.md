# Portafolio profesional · Vanesa Rioja Cruz

Portafolio web del curso **C1342 – Desarrollo Profesional II (2026-2)**, hecho con HTML, CSS y JavaScript puro (sin frameworks ni compilación), listo para GitHub Pages.

## Estructura

```
portafolio/
├── index.html          # Las 5 secciones pedidas
├── styles.css          # Diseño y responsive
├── script.js           # Menú, animaciones y CONFIG (tus enlaces)
├── README.md
└── assets/
    ├── CV_Vanesa_Rioja.pdf
    ├── favicon.svg
    └── img/ (retrato, muelle, atardecer, vista previa del CV)
```

## Publicar en GitHub Pages (opción A: desde la web, sin comandos)

1. Entra a <https://github.com/new>.
2. Nombre del repositorio: `portafolio` (o `tu-usuario.github.io` si quieres la URL más corta). Déjalo **Public** y crea el repo.
3. En el repo, pulsa **Add file → Upload files** y arrastra **todo el contenido** de esta carpeta (incluida `assets/`). Pulsa **Commit changes**.
4. Ve a **Settings → Pages**.
5. En **Build and deployment → Source** elige **Deploy from a branch**; en **Branch** elige `main` y la carpeta `/ (root)`; pulsa **Save**.
6. Espera 1–2 minutos. Tu portafolio quedará en:
   - `https://TU-USUARIO.github.io/portafolio/` (repo llamado `portafolio`), o
   - `https://TU-USUARIO.github.io/` (repo llamado `TU-USUARIO.github.io`).

## Publicar (opción B: con Git)

```bash
cd portafolio
git init
git add .
git commit -m "Portafolio profesional"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/portafolio.git
git push -u origin main
```

Luego haz los pasos 4 a 6 de la opción A.

## Personalizar (lo que falta de tu parte)

Abre `script.js` y completa el objeto `CONFIG` al inicio:

- `links`: ya están cargados tu perfil de GitHub y tus repositorios públicos. Faltan los de Portal PLM, procesamiento en paralelo y dashboards BI (vacíos a propósito: mientras estén vacíos esos botones **no se muestran**, así no hay enlaces rotos). Si PinSearch (repo del equipo) no abre sin iniciar sesión, déjalo vacío o pide a tu compañero que lo haga público.
- `testimonios`: opcional; añade frases de compañeros o mentores con su nombre. Si queda `[]`, la sección no aparece.

Para editar en GitHub sin descargar nada: abre el archivo en el repo y pulsa el ícono del lápiz.

## Antes de entregar (checklist)

- [ ] Abrí el link público desde el celular y desde la computadora.
- [ ] Probé todos los enlaces del menú, el CV y LinkedIn.
- [ ] Revisé la ortografía de todos los textos.
- [ ] Completé los enlaces de GitHub en `script.js`.
- [ ] Pegué el link del portafolio en **Blackboard** antes del **3 de diciembre, 2:59 p. m.**

## Notas

- El CV PDF incluye tu teléfono. Si no quieres que sea público, reemplaza `assets/CV_Vanesa_Rioja.pdf` por una versión sin el número (mantén el mismo nombre de archivo).
- Para cambiar las fotos, reemplaza los archivos de `assets/img/` conservando los nombres.
