# ClassMate - núcleo de reglas de negocio (v1.0.1)

Código verificable del piloto de ClassMate. Contiene las reglas que no dependen de la interfaz:
notas y promedios, asistencia, permisos por rol, códigos de verificación, filtro de lenguaje,
archivos permitidos, cuestionarios de un intento, entrega y revisión de tareas, avisos de tareas
por vencer, sesiones de estudio, importación y exportación CSV con el sistema académico, mensajes
por curso y grupos por carrera. La interfaz web, la API y la base de datos se construyen sobre
estas reglas durante el piloto.

Requiere Node.js 22.6 o superior.

    npm install
    npm test         # 39 pruebas unitarias y de integración
    npm run cobertura
    npm run check    # análisis estático (TypeScript en modo estricto)
    npm run demo     # recorrido del aviso antes de que venza una tarea
    git log --oneline

Ver CHANGELOG.md para el detalle de cada versión.
