import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), "index.html"),
        negociosLocales: resolve(process.cwd(), "negocios-locales/index.html"),
        autonomos: resolve(process.cwd(), "autonomos/index.html"),
        restaurantes: resolve(process.cwd(), "restaurantes/index.html"),
        gimnasios: resolve(process.cwd(), "gimnasios/index.html"),
        clinicas: resolve(process.cwd(), "clinicas/index.html"),
        landingPages: resolve(process.cwd(), "landing-pages/index.html"),
        disenadorWebMadrid: resolve(process.cwd(), "disenador-web-madrid/index.html"),
        disenoWebAMedida: resolve(process.cwd(), "diseno-web-a-medida/index.html"),
        redisenosWeb: resolve(process.cwd(), "redisenos-web/index.html"),
        preciosWeb: resolve(process.cwd(), "blog/cuanto-cuesta-una-pagina-web/index.html"),
        casoCaballeroJudo: resolve(process.cwd(), "proyectos/caballero-judo/index.html"),
        tiendasOnline: resolve(process.cwd(), "tiendas-online/index.html"),
        posicionamientoSeo: resolve(process.cwd(), "posicionamiento-seo/index.html"),
        mantenimientoWeb: resolve(process.cwd(), "mantenimiento-web/index.html"),
        blog: resolve(process.cwd(), "blog/index.html"),
        cartaRestaurante: resolve(process.cwd(), "blog/carta-restaurante-en-el-movil/index.html"),
        redisenoSeo: resolve(process.cwd(), "blog/rediseno-web-sin-perder-seo/index.html"),
        webClinica: resolve(process.cwd(), "blog/web-de-clinica-y-confianza/index.html"),
        landingLocal: resolve(process.cwd(), "blog/landing-para-una-campana-local/index.html"),
        encargarTextos: resolve(process.cwd(), "blog/como-encargar-los-textos-de-tu-web/index.html"),
        erroresAutonomo: resolve(process.cwd(), "blog/errores-de-una-web-de-autonomo/index.html"),
        avisoLegal: resolve(process.cwd(), "aviso-legal/index.html"),
        privacidad: resolve(process.cwd(), "privacidad/index.html"),
        cookies: resolve(process.cwd(), "cookies/index.html")
      }
    }
  }
});
