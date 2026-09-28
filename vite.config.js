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
        casoCaballeroJudo: resolve(process.cwd(), "proyectos/caballero-judo/index.html")
      }
    }
  }
});
