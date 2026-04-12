// API Server

const swaggerUI = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");
const express = require("express");
const cors = require("cors");
const db = require("./db");

// Puerto de la API REST
const PORT = process.env.PORT || 3001;

const app = express();
app.use(cors());
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Teachers Reservation API",
      version: "1.0.0",
      description: "API para la gestión de docentes y reservas",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./index.js"], // Indica dónde están tus rutas (este mismo archivo)
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerDocs));

/**
 * @swagger
 * /teachers:
 *   get:
 *     summary: Obtiene el listado de docentes
 *     tags: [Teachers]
 *     responses:
 *       200:
 *         description: Listado de docentes con su información
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 *                   email:
 *                     type: string
 *                   phone:
 *                     type: string
 *                   title:
 *                     type: string
 *                   academic_area:
 *                     type: string
 *                   dedication:
 *                     type: string
 *                   experience_years:
 *                     type: integer
 *                   created_at:
 *                     type: string
 *                     format: date-time
 *                     example: "2024-02-16T17:28:51.595Z"
 *       500:
 *         description: Error interno del servidor
 */
app.get("/teachers", (req, res) => {
  const sql = "SELECT * FROM teachers";

  db.query(sql, (err, results) => {
    if (err) {
      // Status 500: error interno del servidor, fallo bd
      return res.status(500).json({ error: "Error al obtener los docentes" });
    }
    res.json(results);
  });
});

/**
 * @swagger
 * /teachers/{id}:
 *   get:
 *     summary: Obtiene un docente por su ID
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del docente
 *     responses:
 *       200:
 *         description: Información del docente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 name:
 *                   type: string
 *                 email:
 *                   type: string
 *                 phone:
 *                   type: string
 *                 title:
 *                   type: string
 *                 academic_area:
 *                   type: string
 *                 dedication:
 *                   type: string
 *                 experience_years:
 *                   type: integer
 *                 created_at:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-02-16T17:28:51.595Z"
 *       404:
 *         description: Docente no encontrado
 *       500:
 *         description: Error interno del servidor
 */
app.get("/teachers/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM teachers WHERE id = ?";

  db.query(sql, [id], (err, results) => {
    if (err) {
      // Status 500: error interno del servidor, fallo bd
      return res.status(500).json({ error: "error al obtener el docente" });
    }

    if (!results.length) {
      // Status 404: Docente no encontrado
      return res.status(404).json({ error: "docente no encontrado" });
    }

    res.json(results[0]);
  });
});

/**
 * @swagger
 * /teachers:
 *   post:
 *     summary: Crea un nuevo docente
 *     tags: [Teachers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               title:
 *                 type: string
 *               academic_area:
 *                 type: string
 *               dedication:
 *                 type: string
 *               experience_years:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Docente creado exitosamente
 *       400:
 *         description: Error en los datos enviados
 *       500:
 *         description: Error interno del servidor
 */
app.post("/teachers", (req, res) => {
  const {
    name,
    email,
    phone,
    title,
    academic_area,
    dedication,
    experience_years,
  } = req.body;

  if (
    !name?.trim() ||
    !email?.trim() ||
    !phone?.trim() ||
    !title?.trim() ||
    !academic_area?.trim() ||
    !dedication?.trim()
  ) {
    return res.status(400).json({ error: "todos los campos son requeridos" });
  }

  const years = Number(experience_years);
  if (Number.isNaN(years) || years < 0) {
    return res
      .status(400)
      .json({ error: "años de experiencia del docente invalidos" });
  }

  const sql =
    "INSERT INTO teachers(name, email, phone, title, academic_area, dedication, experience_years) VALUES (?,?,?,?,?,?,?)";
  db.query(
    sql,
    [
      name.trim(),
      email.trim(),
      phone.trim(),
      title.trim(),
      academic_area.trim(),
      dedication.trim(),
      years,
    ],
    (err, result) => {
      if (err) {
        // Status 500: error interno del servidor, fallo bd
        return res.status(500).json({ error: "error al guardar el docente" });
      }

      res.status(201).json({
        id: result.insertId,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        title: title.trim(),
        academic_area: academic_area.trim(),
        dedication: dedication.trim(),
        experience_years: years,
      });
    },
  );
});

/**
 * @swagger
 * /teachers/{id}:
 *   put:
 *     summary: Actualiza la información de un docente existente
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID único del docente a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               title:
 *                 type: string
 *               academic_area:
 *                 type: string
 *               dedication:
 *                 type: string
 *               experience_years:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Docente actualizado correctamente
 *       400:
 *         description: Datos invalidos o campos requeridos faltantes
 *       404:
 *         description: Docente no encontrado
 *       500:
 *         description: Error interno del servidor
 */
app.put("/teachers/:id", (req, res) => {
  const { id } = req.params;
  const {
    name,
    email,
    phone,
    title,
    academic_area,
    dedication,
    experience_years,
  } = req.body;

  if (
    !name?.trim() ||
    !email?.trim() ||
    !phone?.trim() ||
    !title?.trim() ||
    !academic_area?.trim() ||
    !dedication?.trim()
  ) {
    return res.status(400).json({ error: "todos los campos son requeridos" });
  }

  const years = Number(experience_years);
  if (Number.isNaN(years) || years < 0) {
    return res
      .status(400)
      .json({ error: "años de experiencia del docente invalidos" });
  }

  const sql =
    "UPDATE teachers SET name=?, email=?, phone=?, title=?, academic_area=?, dedication=?, experience_years=? WHERE id = ?";

  db.query(
    sql,
    [
      name.trim(),
      email.trim(),
      phone.trim(),
      title.trim(),
      academic_area.trim(),
      dedication.trim(),
      years,
      id,
    ],
    (err, result) => {
      if (err) {
        // Status 500: error interno del servidor, fallo bd
        return res
          .status(500)
          .json({ error: "error al actualizar el docente" });
      }

      if (result.affectedRows === 0) {
        // Status 404: No se encontró el docente para actualizar
        return res.status(404).json({ error: "No se encontró el docente para actualizar" });
      }

      res.json({ message: "docente actualizado correctamente" });
    },
  );
});

/**
 * @swagger
 * /teachers/{id}:
 *   delete:
 *     summary: Elimina un docente de la base de datos
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID único del docente a eliminar
 *     responses:
 *       204:
 *         description: Docente eliminado correctamente
 *       404:
 *         description: Docente no encontrado
 *       500:
 *         description: Error interno del servidor
 */
app.delete("/teachers/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM teachers WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      // Status 500: error interno del servidor, fallo bd
      return res.status(500).json({ error: "error al eliminar el docente" });
    }

    // Verificar si realmente se borró algo
    if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'El docente no existe' });
    }

    res.status(204).send();
  });
});

app.listen(PORT, () => {
  console.log("servidor backend corriendo desde el puerto: " + PORT);
});
