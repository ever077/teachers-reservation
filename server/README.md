# Backend de Reservas Docentes

Este backend es una API REST cond endpoints que gestionan las reservas por parte de distintos docentes. Está desarrollada con Node.js, Express y una base de datos MySQL.

## Tencologías utilizadas

1. Node.js
2. Espress
3. Swagger (Documnentación)
4. MySQL (Workbench)

## Vista Previa del Proyecto

Aquí se puede observar la página visual de la documentación de la API.

### Documentación de la API (Swagger)
![Documentación Swagger](../screenshots/swagger-preview.png)
*Endpoints testeados y documentados para el consumo de datos.*

![Documentación Swagger - Endpoint PUT](../screenshots/swagger-preview-2.png)
*Endpoint de actualización de datos, indicando la estrucrura de la respuestas y los posibles errores.*

## Creación del proyecto

Aqui se explican los comandos utilizados al comenzar el proyecto.

1. Primero se debe estar posicionado en la terminal dentro de la carpeta ```/server```:

  ```bash
    cd server
  ```

2. Iniciar un proyecto de Node.js:
  ```bash
    npm init -y
  ```

3. Instalar dependencias y librerias necesarias:
  ```bash
    npm install express cors mysql2 dotenv
  ```

4. Instalar nodemon:
  ```bash
    npm install nodemon --seve-dev
  ```

5. Configuro el entorno DEV y el de Producción para indicar los comandos a ejecutar al hacer ```npm run dev``` y ```npm run build```.  
  Para eso, en el package.json agrego:
  ```json
    "scripts": {
      "start": "node index.js",
      "dev": "nodemon index.js",
      ...
    }
  ```

6. Script para la creación de la Base de Datos:
  ```sql
  CREATE DATABASE teachers_db;

  USE docentesteachers_db_db;

  CREATE TABLE teachers(
    id INT primary key auto_increment,
    name VARCHAR(150) not null,
    email VARCHAR(150) not null,
    phone VARCHAR(150) not null,
    title VARCHAR(150) not null,
    academic_area VARCHAR(150) not null,
    dedication VARCHAR(80) not null,
    experience_years INT not null default 0,
    created_at TIMESTAMP not null default current_timestamp
  );
  ```

7. Configuración de la base de datos en el archivo ```db.js```.

8. Instalación de la documentación Swagger:
  ```bash
    npm install swagger-ui-express swagger-jsdoc
  ```  
  * La configuración se realiza en el archivo ```index.js```.
 
## Ejecución del servidor

Ejecutar el backend en modo DEV:
  ```bash
    cd server
    npm run dev
  ```

La aplicación se ejecuta en el puerto ```3000``` accediendo:

```text
http://localhost:3000/
```

**Importante:** Asegúrate de tener la **Base de Datos** ejecutando. Si usas MySQL Workbench, este debe estár abierto.

## Acceso a la documentación Swagger

```text
http://localhost:3000/api-docs/
```

## Endpoints de la API

- GET: /teachers
- GET: /teachers/{id}
- POST: /teachers
- PUT: /teachers/{id}
- DELETE: /teachers/{id}

## Autor

Proyecto desarrollado por **Godoy, Ever Dario** (4E-Software) como parte de la formación práctica en DevSeniorCode.

**Github:** [ever077](https://github.com/ever077/)


**Nota:** Este proyecto es educativo y está diseñado para demostrar habilidades en el desarrollo de microservicios y aplicaciones empresariales.

---

⌨️ con ❤️ por Ever 😊
