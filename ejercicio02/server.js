const http = require('http');
const fs = require('fs');
const path = require('path');
const handlebars = require('handlebars');
const url = require('url');

// Registrar helper para comparar notas (gte = greater than or equal)
handlebars.registerHelper('gte', function(a, b) {
    return a >= b;
});

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    res.setHeader('Content-Type', 'text/html');

    if (pathname === '/') {
        const templatePath = path.join(__dirname, 'views', 'home.hbs');
        const templateSource = fs.readFileSync(templatePath, 'utf-8');
        const template = handlebars.compile(templateSource);
        const html = template({ title: 'Mi Web App con Handlebars' });
        res.end(html);
    } 
    else if (pathname === '/about') {
        const templatePath = path.join(__dirname, 'views', 'about.hbs');
        const templateSource = fs.readFileSync(templatePath, 'utf-8');
        const template = handlebars.compile(templateSource);
        const html = template({ 
            course: 'Desarrollo de Aplicaciones Web Avanzado', 
            professor: 'Ricardo Coello Palomino', 
            date: new Date().toLocaleDateString() 
        });
        res.end(html);
    }
    else if (pathname === '/students') {
        const templatePath = path.join(__dirname, 'views', 'students.hbs');
        const templateSource = fs.readFileSync(templatePath, 'utf-8');
        const template = handlebars.compile(templateSource);
        
        // Datos de estudiantes (se pasan desde el servidor)
        const studentsData = [
            { name: 'Ana García', grade: 18 },
            { name: 'Luis Pérez', grade: 14 },
            { name: 'María López', grade: 16 },
            { name: 'Carlos Ruiz', grade: 13 },
            { name: 'Sofía Díaz', grade: 19 }
        ];

        const html = template({ students: studentsData });
        res.end(html);
    }
    else {
        res.statusCode = 404;
        res.end('<h1>404 - Página no encontrada</h1>');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor Handlebars corriendo en http://localhost:${PORT}`);
    console.log('Rutas disponibles:');
    console.log('  - http://localhost:3000/ (Home)');
    console.log('  - http://localhost:3000/about (Acerca de)');
    console.log('  - http://localhost:3000/students (Estudiantes)');
});