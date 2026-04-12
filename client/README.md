# Frontend de Reservas Docentes

Este es el cliente web para la gestión de docentes, desarrollado con **React** y **Vite**. Permite visualizar, registrar, editar y eliminar profesores a través de una interfaz moderna y responsiva que consume la API del backend.

## Tecnologías utilizadas

1. **React 18** (Biblioteca de UI)
2. **Vite** (Herramienta de compilación rápida)
3. **Tailwind CSS v4** (Framework de estilos)
4. **Fetch API** (Consumo de servicios)

## Vista Previa del Proyecto

Aquí se puede observar el funcionamiento de la interfaz y la documentación de la API.

### Interfaz de Usuario (Frontend)
![Dashboard de Docentes](../screenshots/frontend-preview.png)
*Interfaz desarrollada con React y Tailwind CSS v4.*

### Documentación de la API (Swagger)
![Documentación Swagger](../screenshots/swagger-preview.png)
*Endpoints testeados y documentados para el consumo de datos.*

![Documentación Swagger - Endpoint PUT](../screenshots/swagger-preview-2.png)
*Endpoint de actualización de datos, indicando la estrucrura de la respuestas y los posibles errores.*

## Creación del proyecto

Pasos realizados para configurar el entorno de desarrollo desde cero.

1. Posicionarse en la terminal dentro de la carpeta `/client`:
  
    ```bash
    cd client
    ```

2. Iniciar el proyecto con Vite:
  
    ```bash
    npm create vite@latest . -- --template react
    ```

3. Instalar dependencias base:
  
    ```bash
    npm install
    ```

4. Configuración de **Tailwind CSS v4**:
   En esta versión, Tailwind se integra directamente como plugin de Vite.

   - Instalación de paquetes:
   
    ```bash
    npm install tailwindcss@next @tailwindcss/vite
    ```

   - Configuración en el archivo ```vite.config.js```:

    ```javascript
    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'
    import tailwindcss from '@tailwindcss/vite'

    export default defineConfig({
      plugins: [
        react(),
        tailwindcss(),
      ],
    })
    ```

5. Importación de estilos en ```src/index.css```:

    ```javascript
    @import "tailwindcss";
    ```

## Configuración del Entorno

Para que el frontend pueda comunicarse con la API, es necesario configurar la URL del backend:

1. En la raíz de la carpeta `/client`, crea un archivo llamado `.env`.
2. Copia el contenido de `.env.example` o pega la siguiente variable:
   ```text
   VITE_API_URL=http://localhost:3001
   ```

## Ejecución del entorno

Para levantar el servidor de desarrollo del frontend:

1. Asegurarse de estar en la carpeta cliente:
   
    ```bash
    cd client
    ```

2. Ejecutar el comando de desarrollo:

    ```bash
    npm run dev
    ```

La aplicación se ejecutará por defecto en:

  ```text
  http://localhost:5173/
  ```

**Importante:** Asegúrate de tener el **Backend** corriendo en el puerto 3001 para que las peticiones del formulario funcionen correctamente.

## Estructura de componentes

- **Formulario:** Captura de datos personales y académicos del docente.

- **Tabla de Registros:** Visualización de la base de datos de profesores con opciones de gestión.

- **Modo Edición:** Permite cargar los datos de un docente existente para actualizarlos mediante el método PUT.

## Autor

Proyecto desarrollado por **Godoy, Ever Dario** (4E-Software) como parte de la formación práctica en DevSeniorCode.

**Github:** [ever077](https://github.com/ever077/)


**Notas:**
- Este proyecto demuestra la integración de una SPA (Single Page Application) con una arquitectura de microservicios.
- Este proyecto es educativo y está diseñado para demostrar habilidades en el desarrollo de microservicios y aplicaciones empresariales.

---

⌨️ con ❤️ por Ever 😊