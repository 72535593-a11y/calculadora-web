# Calculadora web

## Windows: ejecución y evidencias
1. Extraer el ZIP completo. Abrir `src/index.html` con Chrome o Edge. Probar 10 + 5 y 10 / 0. Capturar la pantalla.
2. Abrir PowerShell en la raíz del proyecto. Instalar Node.js 22 y Git si no están disponibles.
3. Ejecutar `node --test tests/calculadora.test.js` y capturar los resultados.
4. Ejecutar `git branch` y `git log --oneline --all --graph` (el ZIP incluye .git). Si Git indica propietario distinto, autorizar únicamente esta carpeta con `git config --global --add safe.directory "$(Get-Location)"`.
5. Abrir Docker Desktop y esperar que el motor esté activo. Ejecutar `docker build -t calculadora-web .` y luego `docker run -d --name calculadora-web -p 8080:80 calculadora-web`. Abrir http://localhost:8080 y ejecutar `docker ps`. Capturar ambos. Para detener: `docker stop calculadora-web`; para eliminar: `docker rm calculadora-web`.
6. Opcional: crear repositorio vacío en GitHub, sin README. Ejecutar `git remote add origin URL_DEL_REPOSITORIO` (reemplazar URL), `git push -u origin main` y `git push -u origin develop`. Revisar Actions y Packages. La publicación GHCR requiere permisos de escritura de paquetes. No hay credenciales en el proyecto.

Pruebas locales: 10 de 10 aprobadas con Node.js 22. Docker y GitHub Actions pendientes de ejecución en un entorno con Docker y cuenta GitHub. La publicación de imagen no equivale a desplegarla automáticamente en un servidor.
