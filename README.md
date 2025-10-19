
# Proyecto: users-back

Descripción
-----------

Este repositorio contiene un pequeño proyecto backend (Node.js) para manejar un conjunto de usuarios de ejemplo. Los datos de ejemplo fueron generados en Mockaroo y están incluidos en la carpeta `data/`.

El objetivo del proyecto es servir como ejercicio o plantilla para manejar datos en formato JSON y exponerlos/consumirlos desde un servidor Node.js simple (archivo principal `index.js`).

Estructura del proyecto
-----------------------

- `index.js` - Punto de entrada del servidor/aplicación.
- `package.json` - Metadatos y dependencias del proyecto.
- `data/users.js` - Archivo con los datos de usuarios generados (exporta el JSON o contiene la data).
- `data/screenshots/` - Carpeta destinada a almacenar capturas (por ejemplo, imagen de Mockaroo).
 - `LICENSE` - Archivo de licencia (MIT) en la raíz del proyecto.

Cómo crear y ejecutar el proyecto
-------------------------------

1. Clona este repositorio o copia los archivos al equipo.
2. Abre una terminal en la carpeta del proyecto.
3. Instala dependencias (si las hay):

	```pwsh
	npm install
	```

4. Ejecuta la aplicación:

	```pwsh
	node index.js
	```

	Nota: Si `index.js` requiere variables de entorno o un comando diferente (por ejemplo `npm start`), ajusta los pasos anteriores según corresponda.

Datos (Mockaroo)
----------------

Los datos de ejemplo (JSON) fueron creados usando Mockaroo. Puedes reemplazar o regenerar los datos siguiendo estos pasos:

1. Ve a https://mockaroo.com
2. Define las columnas/propiedades que necesites (nombre, email, dirección, etc.).
3. Selecciona formato JSON y descarga el resultado.
4. Guarda el JSON en `data/` (por ejemplo `data/users.json`) o actualiza `data/users.js` según la estructura del proyecto.

Imagen de la configuración en Mockaroo
------------------------------------

A continuación se muestra la captura de pantalla de la configuración en Mockaroo. La imagen incluida en el repositorio es la captura original que subiste:

![Captura Mockaroo](data/screenshots/mockaroo.png)

Licencia
--------

Este proyecto se publica bajo la licencia MIT. Consulta el archivo `LICENSE` en la raíz del repositorio para ver el texto completo.

Autor
-----

Jonathan Cañola Salazar



