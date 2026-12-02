import { defineConfig } from 'vite';

export default defineConfig({
  // Rutas relativas: así la aplicación publicada funciona aunque esté en una
  // subcarpeta del servidor (por ejemplo https://servidor/visor/).
  base: './',

  build: {
    rollupOptions: {
      // La aplicación y las dos páginas de desarrollo (no se enlazan desde ella).
      input: {
        principal: 'index.html',
        pruebas: 'pruebas.html',
        laboratorio: 'laboratorio.html'
      }
    }
  },

  server: {
    // Durante el desarrollo, Vite (puerto 5173) reenvía al servidor Python
    // (puerto 8000) todas las peticiones que empiezan por /api. Así, para el
    // navegador, la página y la API parecen estar en el mismo sitio y no da
    // errores de CORS (que saltan cuando una página pide datos a otro origen).
    //
    // Se escribe 127.0.0.1 y no "localhost": en Windows, Node traduce
    // "localhost" a la dirección IPv6 (::1), mientras que uvicorn escucha
    // solo en IPv4 (127.0.0.1), y el proxy no encontraría el servidor.
    //
    // /api-8001 es un SEGUNDO servidor (puerto 8001), solo para el
    // laboratorio: así se pueden tener a la vez los datos pequeños y los
    // grandes (o los grandes con y sin credibilidad simulada) y elegir en la
    // página con cuáles medir.
    proxy: {
      '/api-8001': {
        target: 'http://127.0.0.1:8001',
        rewrite: function (ruta) {
          return ruta.replace(/^\/api-8001/, '/api');
        }
      },
      '/api': 'http://127.0.0.1:8000'
    }
  }
});
