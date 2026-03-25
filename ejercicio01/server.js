const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    // Parsear la URL para obtener el pathname
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    res.setHeader('Content-Type', 'text/html');

    if (pathname === '/') {
        res.statusCode = 200;
        res.end('<h1>Página Principal</h1><p>Bienvenido al servidor Node.js</p>');
    } 
    else if (pathname === '/about') {
        res.statusCode = 200;
        res.end('<h1>Acerca de</h1><p>Información del curso.</p>');
    } 
    else if (pathname === '/contact') {
        res.statusCode = 200;
        res.end('<h1>Contacto</h1><p>Formulario de contacto.</p>');
    } 
    else if (pathname === '/services') {
        // TAREA 1: Agregar ruta /services
        res.statusCode = 200;
        res.end('<h1>Servicios</h1><ul><li>Desarrollo Web</li><li>Consultoría</li><li>Soporte</li></ul>');
    } 
    else if (pathname === '/error') {
        // TAREA 2: Agregar ruta /error con estado 500
        res.statusCode = 500;
        res.end('<h1>Error Interno del Servidor</h1><p>Algo salió mal.</p>');
    } 
    else {
        // Ruta no encontrada (404)
        res.statusCode = 404;
        res.end('<h1>404 - Página no encontrada</h1>');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});