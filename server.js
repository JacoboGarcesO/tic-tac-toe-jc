// server.js
const express = require('express');
const path = require('path');
const chokidar = require('chokidar');
const { Server } = require('socket.io');
const http = require('http');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

// Middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal que sirve el HTML con el script de recarga
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Configurar Socket.IO para comunicación en tiempo real
io.on('connection', (socket) => {
    console.log('Cliente conectado para hot reload');
    
    socket.on('disconnect', () => {
        console.log('Cliente desconectado');
    });
});

// Configurar el watcher para archivos estáticos
const watcher = chokidar.watch('./public', {
    ignored: /node_modules/,
    persistent: true,
    ignoreInitial: true
});

// Eventos del watcher
watcher.on('change', (filePath) => {
    console.log(`Archivo modificado: ${filePath}`);
    // Enviar señal de recarga a todos los clientes conectados
    io.emit('reload');
});

watcher.on('add', (filePath) => {
    console.log(`Archivo agregado: ${filePath}`);
    io.emit('reload');
});

watcher.on('unlink', (filePath) => {
    console.log(`Archivo eliminado: ${filePath}`);
    io.emit('reload');
});

// Iniciar el servidor
server.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log('👀 Observando cambios en la carpeta public/');
    console.log('🔄 Hot reload activado');
});

// Manejo de errores
process.on('SIGINT', () => {
    console.log('\n⏹️  Deteniendo servidor...');
    watcher.close();
    server.close();
    process.exit(0);
});