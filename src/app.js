// src/app.js
const os = require('os');

console.log("=== LOGGER-CLI / SYSTEM-ANALITICS ===");
console.log("Selecciona un módulo para ejecutar:");
console.log("1. Registro y Depuración");
console.log("2. Herramienta CLI");
console.log("3. Monitor del Sistema");
console.log("Ingresa un número (1-3):");

process.stdin.setEncoding('utf-8');
process.stdin.on('data', (data) => {
  const opcion = data.trim();

  switch (opcion) {
    case '1': {
      // === PRACTICA 1: REGISTRO Y DEPURACIÓN ===
      console.log("=== Inicio del sistema ===");

      console.time("ProcesoPrincipal");

      function accesoUsuario(usuario) {
        console.count(`Acceso de usuario ${usuario}`);
      }

      accesoUsuario('Carlos');
      accesoUsuario('Ana');
      accesoUsuario('Carlos');

      console.warn("Capacidad de usuarios alcanzando el límite");
      console.error("Error: No se pudo conectar a la base de datos");

      const usuarios = [
        { nombre: "Carlos", rol: "Admin" },
        { nombre: "Ana", rol: "User" }
      ];

      console.table(usuarios);

      console.timeEnd("ProcesoPrincipal");

      console.log("=== Fin del sistema ===");

      process.exit(0);
      break;
    }

    case '2': {
      // === PRACTICA 2: CLI SIMPLE ===
      console.log('Bienvenido a la CLI de ejemplo');
      console.log('Comandos disponibles: hola, tiempo, salir');

      process.stdin.removeAllListeners('data'); // limpiar listener del menú
      process.stdin.on('data', (cmd) => {
        const input = cmd.trim().toLowerCase();

        switch (input) {
          case 'hola':
            console.log('¡Hola! ¿Cómo estás?');
            break;
          case 'tiempo':
            console.log(`Tiempo activo: ${process.uptime().toFixed(2)} segundos`);
            break;
          case 'salir':
            console.log('Saliendo...');
            process.exit(0);
            break;
          default:
            console.log('Comando no reconocido');
        }

        process.stdout.write('Ingresa un nuevo comando: ');
      });
      break;
    }

    case '3': {
      // === PRACTICA 3: MONITOR DEL SISTEMA ===
      function mostrarInformacion() {
        console.clear();

        console.log('🖥️  Monitor de Sistema');
        console.log('========================');
        console.log(`Sistema: ${os.platform()} (${os.arch()})`);
        console.log(`CPU: ${os.cpus()[0].model}`);
        console.log(`Cores: ${os.cpus().length}`);
        console.log(`Memoria Libre: ${(os.freemem() / (1024 * 1024)).toFixed(2)} MB`);
        console.log(`Memoria Total: ${(os.totalmem() / (1024 * 1024)).toFixed(2)} MB`);
        console.log(`Uptime: ${(os.uptime() / 60).toFixed(2)} minutos`);
        console.log(`Usuario: ${os.userInfo().username}`);
        console.log('========================\n');
      }

      mostrarInformacion();
      setInterval(mostrarInformacion, 5000);

      break;
    }

    default:
      console.log("❌ Opción no válida. Intenta con 1, 2 o 3.");
  }
});
