// Datos en memoria (simulando base de datos)
let students = [
    { 
        id: 1, 
        name: 'Ana García', 
        email: 'ana@test.com', 
        career: 'Sistemas', 
        phone: '999111222', 
        status: 'active', 
        grade: 18 
    },
    { 
        id: 2, 
        name: 'Luis Pérez', 
        email: 'luis@test.com', 
        career: 'Industrial', 
        phone: '999333444', 
        status: 'inactive', 
        grade: 12 
    }
];

let nextId = 3;

module.exports = {
    // Obtener todos los estudiantes
    getAll: () => students,
    
    // Obtener estudiante por ID
    getById: (id) => students.find(s => s.id === id),
    
    // Crear nuevo estudiante (Tarea 3.g.1 y 3.g.2)
    create: (student) => {
        // Validación: campos obligatorios
        if (!student.name || !student.email || !student.career || !student.phone) {
            throw new Error('Faltan campos obligatorios: name, email, career, phone');
        }
        const newStudent = { 
            id: nextId++, 
            ...student 
        };
        students.push(newStudent);
        return newStudent;
    },

    // Actualizar estudiante (Tarea 3.g.1)
    update: (id, updatedData) => {
        const index = students.findIndex(s => s.id === id);
        if (index === -1) return null;
        students[index] = { ...students[index], ...updatedData, id };
        return students[index];
    },

    // Eliminar estudiante
    delete: (id) => {
        const index = students.findIndex(s => s.id === id);
        if (index === -1) return false;
        students.splice(index, 1);
        return true;
    },

    // Tarea 3.g.3.a: Listar por estado
    listByStatus: (status) => {
        return students.filter(s => s.status === status);
    },
    
    // Tarea 3.g.3.b: Listar por nota mínima
    listByGrade: (minGrade) => {
        return students.filter(s => s.grade >= minGrade);
    }
};