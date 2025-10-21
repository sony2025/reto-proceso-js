//  Crea un script donde tomes el nombre del usuario como argumento, solicites la edad a través de la entrada estándar, y luego imprimas un mensaje personalizado en la salida estándar utilizando su nombre y edad. Por último, configura el evento para manejar el cierre del programa.
const readline = require('readline');

// Obtener el nombre del usuario desde los argumentos de la línea de comandos
const nombreUsuario = process.argv[2];

if (!nombreUsuario) {
    console.log('Por favor, proporciona tu nombre como argumento.');
    process.exit(1);
}

// Configurar la interfaz de lectura para la entrada estándar
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Saludar al usuario y preguntar por su edad
rl.question(`Hola ${nombreUsuario}! ¿Cuántos años tienes? `, (edad) => {
    console.log(`¡${nombreUsuario}, tienes ${edad} años!`);
    rl.close();
});

// Manejar el evento de cierre del programa
rl.on('close', () => {
    console.log('Saliendo del programa con código: 0');
    process.exit(0);
});

// Manejar señales de interrupción (Ctrl+C)
process.on('SIGINT', () => {
    console.log('\nSaliendo del programa con código: 0');
    process.exit(0);
});
