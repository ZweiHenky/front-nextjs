
🚀 Plataforma Azkait - Frontend MVP


 📋 Descripción del proyecto

El frontend de **Azka IT** es el Producto Mínimo Viable (MVP) de una plataforma para conectar talento tecnológico con empresas que buscan reclutar perfiles especializados.

Está desarrollado con Next.js y Tailwind CSS, y orientado principalmente a dos tipos de usuarios:

 👩‍💻 **Candidatos:** pueden registrarse, iniciar sesión, ver su perfil profesional, buscar ofertas y postularse.
 🏢 **Empresas:**  podrán publicar ofertas y revisar postulaciones.

Este MVP incluye las funcionalidades esenciales para validar el flujo principal como registro, autenticación, perfil, postulación, restablecer contraseña, postular vacantes.


 🛠 Tecnologías principales

 Next.js — Framework React para aplicaciones web modernas
 Tailwind CSS — Framework CSS de utilidades para diseño rápido y responsivo
 Vercel — Plataforma de despliegue para aplicaciones Next.js
 Git - utilizó como sistema de control de versiones 


 ⚙️ Cómo ejecutar el proyecto localmente

1. Clona el repositorio

git clone https://github.com/tu-usuario/tu-repo.git

2. Instala dependencias

npm install

3. Ejecuta el servidor de desarrollo

npm run dev


4. Abre en tu navegador [http://localhost:3000](http://localhost:3000)



 ✔ Funcionalidades implementadas

* Registro y login de candidatos
* Registro y login de empresas
* Validación y verificación de correo electrónico
* Visualización del perfil de candidato
* Listado de ofertas laborales
* Postulación a ofertas laborales
* Cambio de contraseña para candidatos y empresas


 🗂 Estructura del proyecto

├── app
│   ├── components
│   │   └── Landing
│   ├── empresas
│   │   ├── buscar-candidatos
│   │   ├── compartir
│   │   ├── componentes
│   │   ├── CrearVacante
│   │   ├── dashboard
│   │   ├── ia
│   │   ├── infoEmpresas
│   │   ├── landing
│   │   ├── layout.tsx
│   │   ├── localstorage
│   │   ├── login-empresas
│   │   ├── mis-vacantes
│   │   ├── pipeline
│   │   ├── recomendaciones
│   │   └── register-empresas
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── talento
│   │   ├── home
│   │   ├── login
│   │   ├── ofertas
│   │   ├── page.tsx
│   │   ├── postulaciones
│   │   ├── recuperar
│   │   ├── register
│   │   └── types
│   ├── test-space
│   │   └── page.tsx
│   ├── validate-email
│   │   └── page.tsx
│   ├── verificado
│   │   └── page.tsx
│   └── verify
│       └── page.tsx
├── components
│   ├── Loader.tsx
│   ├── space-layout.tsx
│   ├── space-validate-email.tsx
│   ├── theme-provider.tsx
│   ├── TokenExtractor.tsx
│   └── ui
│       ├── accordion.tsx
│       ├── alert-dialog.tsx
│       ├── alert.tsx
│       ├── aspect-ratio.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── breadcrumb.tsx
│       ├── button.tsx
│       ├── calendar.tsx
│       ├── card.tsx
│       ├── carousel.tsx
│       ├── checkbox.tsx
│       ├── collapsible.tsx
│       ├── command.tsx
│       ├── context-menu.tsx
│       ├── dialog.tsx
│       ├── drawer.tsx
│       ├── dropdown-menu.tsx
│       ├── form.tsx
│       ├── hover-card.tsx
│       ├── input-otp.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── menubar.tsx
│       ├── navigation-menu.tsx
│       ├── pagination.tsx
│       ├── popover.tsx
│       ├── progress.tsx
│       ├── radio-group.tsx
│       ├── resizable.tsx
│       ├── scroll-area.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── sheet.tsx
│       ├── sidebar.tsx
│       ├── skeleton.tsx
│       ├── slider.tsx
│       ├── sonner.tsx
│       ├── switch.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       ├── toast.tsx
│       ├── toaster.tsx
│       ├── toggle-group.tsx
│       ├── toggle.tsx
│       ├── tooltip.tsx
│       ├── use-mobile.tsx
│       └── use-toast.ts
├── eslint.config.mjs
├── estructura.txt
├── hooks
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib
│   └── utils.ts
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── public
│   ├── azka-logo.png
│   ├── elipceregistro.png
│   ├── file.svg
│   ├── fondoespiral.png
│   ├── fondoFuncion.png
│   ├── fondoImpacto.png
│   ├── fondorecu.png
│   ├── fondosesion.png
│   ├── globe.svg
│   ├── landing
│   │   ├── afirme.png
│   │   ├── azkanauta.png
│   │   ├── broxel.png
│   │   ├── capgemini.png
│   │   ├── dxd.png
│   │   ├── entrevista.png
│   │   ├── globalhitss.png
│   │   ├── hp.png
│   │   ├── ibm.png
│   │   ├── indra.png
│   │   ├── lacomer.png
│   │   ├── laura.png
│   │   ├── mahle.png
│   │   ├── nttdata.png
│   │   ├── oracle.png
│   │   ├── qualitas.png
│   │   ├── rodrigo.png
│   │   ├── softek.png
│   │   ├── tata.png
│   │   ├── tsoft.png
│   │   ├── valeria.png
│   │   └── vexi.png
│   ├── next.svg
│   ├── placeholder-logo.png
│   ├── placeholder-logo.svg
│   ├── placeholder-user.jpg
│   ├── placeholder.jpg
│   ├── placeholder.svg
│   ├── registerEmpresas
│   │   ├── fondo_registro.png
│   │   └── Registroempresa.png
│   ├── registro
│   │   ├── edher.png
│   │   ├── ellipse.png
│   │   ├── imgtierra.png
│   │   └── tierra.png
│   ├── vercel.svg
│   └── window.svg
├── README.md
├── tailwind.config.js
├── tsconfig.json
└── utils
    ├── api.empresas
    │   ├── api.empresas.vacantes.ts
    │   └── recomendatos.manual
    └── api.ts



 🚀 Despliegue en producción

El frontend está desplegado en Vercel y se puede acceder desde:
[https://tu-url-vercel.app](https://tu-url-vercel.app)

---

 📚 Recursos útiles

* [Documentación oficial de Next.js](https://nextjs.org/docs)
* [Documentación oficial de Tailwind CSS](https://tailwindcss.com/docs)
* [Guía de despliegue en Vercel](https://vercel.com/docs)

---

 🤝 Contribuciones

Este proyecto está en etapa MVP. Para futuras contribuciones.

