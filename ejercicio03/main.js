const http = require('http');
const url = require('url');
const repo = require('./repository/studentsRepository');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    res.setHeader('Content-Type', 'application/json');

    // Helper para leer body JSON
    const getBody = () => {
        return new Promise((resolve, reject) => {
            let body = '';
            req.on('data', chunk => body += chunk);
            req.on('end', () => {
                try {
                    resolve(body ? JSON.parse(body) : {});
                } catch (e) { 
                    reject(e); 
                }
            });
            req.on('error', reject);
        });
    };

    // ==================== RUTAS ====================

    // GET /students - Listar todos
    if (pathname === '/students' && method === 'GET') {
        res.statusCode = 200;
        res.end(JSON.stringify(repo.getAll()));
    } 
    
    // POST /students - Crear estudiante (Tarea 3.g.1 y 3.g.2)
    else if (pathname === '/students' && method === 'POST') {
        getBody().then(data => {
            try {
                const newStudent = repo.create(data);
                res.statusCode = 201;
                res.end(JSON.stringify(newStudent));
            } catch (err) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: err.message }));
            }
        }).catch(err => {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'JSON inválido' }));
        });
    }

    // PUT /students/:id - Actualizar estudiante (Tarea 3.g.1)
    else if (pathname.startsWith('/students/') && method === 'PUT') {
        const id = parseInt(pathname.split('/')[2]);
        getBody().then(data => {
            const updated = repo.update(id, data);
            if (updated) {
                res.statusCode = 200;
                res.end(JSON.stringify(updated));
            } else {
                res.statusCode = 404;
                res.end(JSON.stringify({ error: 'Estudiante no encontrado' }));
            }
        });
    }

    // DELETE /students/:id - Eliminar estudiante
    else if (pathname.startsWith('/students/') && method === 'DELETE') {
        const id = parseInt(pathname.split('/')[2]);
        const deleted = repo.delete(id);
        if (deleted) {
            res.statusCode = 200;
            res.end(JSON.stringify({ message: 'Estudiante eliminado' }));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Estudiante no encontrado' }));
        }
    }

    // POST /ListByStatus - Listar por estado (Tarea 3.g.3.a)
    else if (pathname === '/ListByStatus' && method === 'POST') {
        getBody().then(data => {
            const result = repo.listByStatus(data.status);
            res.statusCode = 200;
            res.end(JSON.stringify(result));
        });
    }

    // POST /ListByGrade - Listar por nota (Tarea 3.g.3.b)
    else if (pathname === '/ListByGrade' && method === 'POST') {
        getBody().then(data => {
            const result = repo.listByGrade(data.minGrade);
            res.statusCode = 200;
            res.end(JSON.stringify(result));
        });
    }

    // Ruta no encontrada
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Endpoint no encontrado' }));
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`API REST corriendo en http://localhost:${PORT}`);
    console.log('Endpoints disponibles:');
    console.log('  GET    /students          - Listar todos');
    console.log('  POST   /students          - Crear estudiante');
    console.log('  PUT    /students/:id      - Actualizar estudiante');
    console.log('  DELETE /students/:id      - Eliminar estudiante');
    console.log('  POST   /ListByStatus      - Listar por estado');
    console.log('  POST   /ListByGrade       - Listar por nota mínima');
});
