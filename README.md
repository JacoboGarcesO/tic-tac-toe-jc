# 🎮 Tic-Tac-Toe: Guía para Enseñar Node.js y Express

## 📋 Información General del Curso

**Proyecto:** Servidor Express con Hot Reload para Tic-Tac-Toe  
**Duración:** 1 clase  
**Nivel:** Principiante en Node.js  
**Objetivo:** Aprender a crear un servidor web con Express y implementar hot reload para desarrollo  

---

## 🚀 Descripción del Proyecto

Este proyecto toma un juego de Tic-Tac-Toe estático (HTML, CSS y JavaScript) y lo convierte en una aplicación web servida por un servidor Express con funcionalidad de hot reload para mejorar la experiencia de desarrollo.

---

## 📥 Instalación y Configuración

### **Prerrequisitos:**
- Node.js (versión 16 o superior) - [Descargar aquí](https://nodejs.org/)
- Git - [Descargar aquí](https://git-scm.com/)
- Editor de código (VS Code recomendado)

### **Paso 1: Clonar el Repositorio**
```bash
# Clonar el repositorio
git clone https://github.com/JacoboGarcesO/tic-tac-toe-jc.git

# Navegar al directorio del proyecto
cd tic-tac-toe-jc
```

### **Paso 2: Instalar Dependencias**
```bash
# Instalar todas las dependencias del proyecto
npm install
```

### **Paso 3: Ejecutar el Servidor**
```bash
# Iniciar el servidor de desarrollo
npm start
```

### **Paso 4: Abrir en el Navegador**
Abre tu navegador y ve a: `http://localhost:3000`

### **¡Listo! 🎉**
Ahora puedes modificar los archivos en la carpeta `public/` y ver los cambios automáticamente en el navegador.

---

---

## 🎯 CLASE: De Sitio Estático a Servidor Express con Hot Reload

### **Duración:** 90-120 minutos

### **Objetivos de Aprendizaje:**
- Entender qué es Node.js y para qué se usa
- Aprender los conceptos básicos de Express.js
- Configurar un servidor web básico
- Implementar hot reload para desarrollo
- Comprender la diferencia entre frontend y backend

### **Preparación Previa:**

#### **Conocimientos Previos Requeridos:**
- JavaScript básico (variables, funciones, objetos)
- HTML y CSS básico
- Conceptos básicos de terminal/línea de comandos
- Comprensión de archivos y carpetas

### **Estructura de la Clase:**

#### **1. Introducción a Node.js y Express (20 min)**

**Conceptos clave:**
- ¿Qué es Node.js?
- ¿Qué es un servidor web?
- ¿Qué es Express.js?
- Diferencia entre sitio estático y dinámico

**Demostración:**
- Mostrar el juego funcionando como sitio estático (abriendo index.html)
- Mostrar el mismo juego funcionando en el servidor Express
- Explicar las ventajas del servidor

#### **2. Configuración del Entorno (15 min)**

**Paso a paso:**
```bash
# Verificar instalación de Node.js
node --version
npm --version

# Inicializar proyecto (si empezamos desde cero)
npm init -y

# Instalar Express
npm install express
```

**Conceptos:**
- ¿Qué es npm?
- ¿Qué es package.json?
- ¿Qué son las dependencias?

#### **3. Creando el Servidor Básico (25 min)**

**Crear server.js paso a paso:**
```javascript
// Paso 1: Importar Express
const express = require('express');
const path = require('path');

// Paso 2: Crear la aplicación
const app = express();
const PORT = 3000;

// Paso 3: Configurar archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Paso 4: Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Paso 5: Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
```

**Conceptos clave:**
- `require()` vs `import`
- Middleware en Express
- Rutas y métodos HTTP
- `__dirname` y rutas de archivos

#### **4. Implementando Hot Reload (30 min)**

**Instalar dependencias adicionales:**
```bash
npm install chokidar socket.io
```

**Actualizar server.js:**
```javascript
// Agregar imports
const chokidar = require('chokidar');
const { Server } = require('socket.io');
const http = require('http');

// Crear servidor HTTP y Socket.IO
const server = http.createServer(app);
const io = new Server(server);

// Configurar Socket.IO
io.on('connection', (socket) => {
    console.log('Cliente conectado para hot reload');
});

// Configurar watcher
const watcher = chokidar.watch('./public', {
    ignored: /node_modules/,
    persistent: true,
    ignoreInitial: true
});

watcher.on('change', (filePath) => {
    console.log(`Archivo modificado: ${filePath}`);
    io.emit('reload');
});

// Cambiar app.listen por server.listen
server.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log('🔄 Hot reload activado');
});
```

**Conceptos clave:**
- WebSockets y comunicación en tiempo real
- File watchers
- Eventos del sistema de archivos

#### **5. Configurando el Cliente para Hot Reload (20 min)**

**Agregar al HTML (antes de cerrar </body>):**
```html
<!-- Socket.IO client -->
<script src="/socket.io/socket.io.js"></script>
<script>
    // Conectar con el servidor
    const socket = io();
    
    // Escuchar evento de recarga
    socket.on('reload', () => {
        console.log('🔄 Recargando página...');
        window.location.reload();
    });
    
    // Mostrar estado de conexión
    socket.on('connect', () => {
        console.log('✅ Conectado al servidor de desarrollo');
    });
</script>
```

**Conceptos clave:**
- Cliente Socket.IO
- Eventos del navegador
- `window.location.reload()`

#### **6. Pruebas y Demostración (10 min)**

**Actividades:**
- Modificar estilos CSS y ver cambios automáticos
- Cambiar texto en HTML y observar la recarga
- Modificar JavaScript y verificar funcionamiento
- Explicar el flujo completo del hot reload

---

## 📁 Estructura del Proyecto

```
tic-tac-toe/
├── public/                 # Archivos estáticos (frontend)
│   ├── assets/
│   │   ├── css/
│   │   │   └── style.css   # Estilos del juego
│   │   └── js/
│   │       └── script.js   # Lógica del juego
│   └── index.html          # Página principal
├── server.js               # Servidor Express
├── package.json            # Configuración del proyecto
├── package-lock.json       # Versiones exactas de dependencias
└── README.md               # Este archivo
```

### **Explicación de Archivos:**

- **`public/`**: Contiene todos los archivos que el navegador puede acceder directamente
- **`server.js`**: El servidor Express que sirve los archivos y maneja el hot reload
- **`package.json`**: Define las dependencias y scripts del proyecto
- **`node_modules/`**: Carpeta generada automáticamente con las dependencias (no se sube a Git)

---

## 🛠️ Metodología de Enseñanza

### **Enfoque Práctico:**
- **Coding en vivo:** Todo el código del servidor se desarrolla paso a paso durante la clase
- **De lo simple a lo complejo:** Empezamos con un servidor básico y agregamos funcionalidades
- **Aprendizaje colaborativo:** Los estudiantes participan activamente en la construcción
- **Aplicación inmediata:** Cada concepto se prueba inmediatamente en el navegador

### **Metodología Incremental:**
1. **Servidor básico** → Servir archivos estáticos
2. **Agregar dependencias** → Instalar chokidar y socket.io
3. **Implementar watcher** → Detectar cambios en archivos
4. **Configurar WebSockets** → Comunicación en tiempo real
5. **Cliente JavaScript** → Recibir señales de recarga

---

## 📊 Evaluación y Seguimiento

### **Criterios de Evaluación:**
- ✅ Comprensión de Node.js y su propósito
- ✅ Configuración correcta de Express
- ✅ Implementación de middleware para archivos estáticos
- ✅ Configuración de Socket.IO para comunicación en tiempo real
- ✅ Implementación funcional de hot reload

### **Proyecto Final:**
Los estudiantes deben tener un servidor Express completamente funcional con:
- Servicio de archivos estáticos
- Hot reload automático
- Comunicación WebSocket
- Detección de cambios en archivos
- Logs informativos en consola

---

## 📚 Recursos Adicionales

### **Documentación Oficial:**
- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [Socket.IO Documentation](https://socket.io/docs/)
- [Chokidar Documentation](https://github.com/paulmillr/chokidar)

### **Extensiones Opcionales para Practicar:**
- Agregar rutas adicionales (ej: `/about`, `/api/status`)
- Implementar middleware de logging personalizado
- Agregar variables de entorno con dotenv
- Configurar diferentes puertos para desarrollo y producción
- Implementar compresión gzip
- Agregar CORS para APIs

---

## 💡 Consejos para el Instructor

1. **Verificar instalaciones:** Asegurarse de que todos tengan Node.js instalado antes de empezar
2. **Coding en vivo:** Escribir todo el código del servidor durante la clase
3. **Explicar cada línea:** Node.js puede ser confuso para principiantes
4. **Mostrar errores comunes:** Demostrar qué pasa si falta una dependencia o hay un error de sintaxis
5. **Probar constantemente:** Reiniciar el servidor después de cada cambio importante
6. **Enfoque práctico:** Mínima teoría, máxima implementación
7. **Comparar con sitio estático:** Mostrar las diferencias y ventajas constantemente

---

## 🚨 Posibles Dificultades y Soluciones

| Dificultad | Solución |
|------------|----------|
| Node.js no instalado | Tener instaladores listos o usar replit.com |
| Puertos ocupados | Enseñar a cambiar el puerto en el código |
| Errores de sintaxis | Usar console.log para debugging |
| Módulos no encontrados | Explicar npm install y verificar package.json |
| Socket.IO no conecta | Verificar que el script esté en el HTML |
| Hot reload no funciona | Revisar que los archivos estén en /public |
| Problemas de rutas | Explicar rutas absolutas vs relativas |
| EADDRINUSE error | Enseñar a matar procesos en terminal |

---

## 🔧 Comandos Útiles

### **Durante el Desarrollo:**
```bash
# Iniciar el servidor
npm start

# Instalar nueva dependencia
npm install nombre-paquete

# Ver versión de Node.js
node --version

# Matar proceso en puerto 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Matar proceso en puerto 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill
```

### **Controles del Juego:**
- **Clic en celda:** Realizar movimiento
- **Reset Game:** Reiniciar partida (mantiene puntuación)
- **New Game:** Nuevo juego completo (resetea puntuación)
- **Hot Reload:** Automático al guardar archivos en /public

---

## 🏆 Objetivos de Aprendizaje Alcanzados

Al completar este proyecto, los estudiantes habrán aprendido:

### **Conceptos de Node.js:**
- ✅ Qué es Node.js y para qué se usa
- ✅ Sistema de módulos con `require()`
- ✅ Diferencia entre frontend y backend
- ✅ Gestión de dependencias con npm
- ✅ Estructura de un proyecto Node.js

### **Conceptos de Express:**
- ✅ Creación de un servidor web básico
- ✅ Middleware para archivos estáticos
- ✅ Rutas y métodos HTTP
- ✅ Manejo de puertos y configuración

### **Conceptos de Desarrollo Web:**
- ✅ Comunicación en tiempo real con WebSockets
- ✅ File watchers y detección de cambios
- ✅ Hot reload para desarrollo
- ✅ Diferencia entre desarrollo y producción

### **Herramientas de Desarrollo:**
- ✅ Terminal y línea de comandos
- ✅ Gestión de procesos
- ✅ Debugging con console.log
- ✅ Manejo de errores comunes

---

## 📝 Notas Finales

Este proyecto proporciona una excelente introducción a Node.js y Express de manera práctica. Los estudiantes aprenden conceptos fundamentales del desarrollo backend mientras ven resultados inmediatos en el navegador.

### **Próximos Pasos Sugeridos:**
1. **APIs REST:** Crear endpoints para guardar/cargar partidas
2. **Base de Datos:** Conectar con MongoDB o PostgreSQL
3. **Autenticación:** Implementar login de usuarios
4. **Deploy:** Subir a Heroku, Vercel o Railway
5. **Testing:** Agregar pruebas con Jest

**¡Buena suerte con tu clase! 🚀**

---

*Desarrollado como material educativo para enseñanza de Node.js y Express*