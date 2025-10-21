# Reto Proceso Node.js

Este es un script de Node.js que demuestra el manejo de argumentos de línea de comandos y entrada estándar.

## Descripción

El programa:

- Toma el nombre del usuario como argumento de línea de comandos
- Solicita la edad a través de la entrada estándar
- Muestra un mensaje personalizado con el nombre y edad
- Maneja correctamente el cierre del programa

## Uso

```bash
node node.js [nombre]
```

### Ejemplo

```bash
$ node node.js Hugo
Hola Hugo! ¿Cuántos años tienes? 20
¡Hugo, tienes 20 años!
Saliendo del programa con código: 0
```

## Requisitos

- Node.js (cualquier versión reciente)

## Características

- Manejo de argumentos de línea de comandos con `process.argv`
- Interfaz de lectura con el módulo `readline`
- Manejo de eventos de cierre y señales de interrupción
- Validación de entrada del usuario