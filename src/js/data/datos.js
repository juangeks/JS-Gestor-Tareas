// datos.js
// Array de tareas cargado por defecto. Se usa "var" a propósito: así queda como
// variable global y la ventana del formulario puede alcanzarla con window.opener.
// Las fechas están pensadas para "hoy" = 7 de diciembre de 2026 (los días
// restantes y las tareas vencidas cambiarán con la fecha real).

export const tareas = [
    {
        id: "TAR-0001",
        titulo: "Diseñar logotipo",
        responsable: "Lucía Martín Ruiz",
        email: "lucia.martin@correo.es",
        telefono: "612345678",
        fechaCreacion: "2026-11-02",
        fechaLimite: "2026-12-20",
        prioridad: "alta",
        estado: "en curso",
        etiquetas: ["diseño", "frontend"],
        horas: 12
    },
    {
        id: "TAR-0002",
        titulo: "Configurar servidor de pruebas",
        responsable: "Álvaro Gómez Pérez",
        email: "alvaro.gomez@correo.es",
        telefono: "698765432",
        fechaCreacion: "2026-10-15",
        fechaLimite: "2026-11-30", // vencida y sin terminar
        prioridad: "alta",
        estado: "pendiente",
        etiquetas: ["devops", "backend"],
        horas: 20
    },
    {
        id: "TAR-0003",
        titulo: "Redactar manual de usuario",
        responsable: "María José López Fernández",
        email: "mj.lopez@gmail.com",
        telefono: "654112233",
        fechaCreacion: "2026-11-10",
        fechaLimite: "2026-12-18",
        prioridad: "media",
        estado: "pendiente",
        etiquetas: ["docs"],
        horas: 16
    },
    {
        id: "TAR-0004",
        titulo: "Pruebas de la pasarela de pago",
        responsable: "Carlos Sánchez Vargas",
        email: "carlos.svargas@hotmail.com",
        telefono: "611223344",
        fechaCreacion: "2026-11-20",
        fechaLimite: "2026-12-12",
        prioridad: "alta",
        estado: "en curso",
        etiquetas: ["testing", "backend"],
        horas: 24
    },
    {
        id: "TAR-0005",
        titulo: "Maquetar la página de inicio",
        responsable: "Lucía Martín Ruiz",
        email: "lucia.martin@correo.es",
        telefono: "612345678",
        fechaCreacion: "2026-11-05",
        fechaLimite: "2026-12-04", // pasada, pero está hecha: no cuenta como vencida
        prioridad: "media",
        estado: "hecha",
        etiquetas: ["frontend", "diseño"],
        horas: 18
    },
    {
        id: "TAR-0006",
        titulo: "Crear la API de usuarios",
        responsable: "Elena Díaz Navarro",
        email: "elena.diaz@correo.es",
        telefono: "622334455",
        fechaCreacion: "2026-10-28",
        fechaLimite: "2026-12-22",
        prioridad: "alta",
        estado: "en curso",
        etiquetas: ["backend"],
        horas: 40
    },
    {
        id: "TAR-0007",
        titulo: "Revisar accesibilidad",
        responsable: "David Jiménez Castro",
        email: "david.jc@yahoo.es",
        telefono: "633445566",
        fechaCreacion: "2026-11-25",
        fechaLimite: "2027-01-15",
        prioridad: "baja",
        estado: "pendiente",
        etiquetas: ["frontend", "testing"],
        horas: 8
    },
    {
        id: "TAR-0008",
        titulo: "Documentar la API",
        responsable: "Elena Díaz Navarro",
        email: "elena.diaz@correo.es",
        telefono: "622334455",
        fechaCreacion: "2026-11-18",
        fechaLimite: "2026-12-30",
        prioridad: "media",
        estado: "pendiente",
        etiquetas: ["docs", "backend"],
        horas: 14
    },
    {
        id: "TAR-0009",
        titulo: "Automatizar el despliegue",
        responsable: "Laura Molina Ortiz",
        email: "laura.molina@correo.es",
        telefono: "644556677",
        fechaCreacion: "2026-11-12",
        fechaLimite: "2026-12-15",
        prioridad: "alta",
        estado: "hecha",
        etiquetas: ["devops"],
        horas: 30
    },
    {
        id: "TAR-0010",
        titulo: "Optimizar consultas de la base de datos",
        responsable: "Antonio Ruiz Blanco",
        email: "antonio.ruiz@gmail.com",
        telefono: "655667788",
        fechaCreacion: "2026-11-03",
        fechaLimite: "2026-12-05", // vencida y en curso
        prioridad: "media",
        estado: "en curso",
        etiquetas: ["backend"],
        horas: 22
    },
    {
        id: "TAR-0011",
        titulo: "Prototipo de la app móvil",
        responsable: "Carmen García Moreno",
        email: "carmen.garcia@hotmail.com",
        telefono: "666778899",
        fechaCreacion: "2026-11-16",
        fechaLimite: "2027-01-31",
        prioridad: "baja",
        estado: "pendiente",
        etiquetas: ["diseño"],
        horas: 35
    },
    {
        id: "TAR-0012",
        titulo: "Test de carga del servidor",
        responsable: "Francisco Romero Gil",
        email: "fran.romero@correo.es",
        telefono: "677889900",
        fechaCreacion: "2026-11-27",
        fechaLimite: "2026-12-19",
        prioridad: "media",
        estado: "en curso",
        etiquetas: ["testing", "devops"],
        horas: 16
    }
];