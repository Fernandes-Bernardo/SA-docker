import express from "express";
import sqlite from "better-sqlite3";
import type { User } from "./type/user.ts";
import { isUser } from "./type/user.ts";
import db from "./db.ts";
import { preparedStatements } from "./db.ts";
import { isRole } from "./type/area.ts";
import { DateNow } from "./helper/date.ts";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.ts";

const port = 3000;
const app = express();

    //middleware can implement futher functions such as session handling..
const middleware = function (req, res, next) {
      console.log("access detected ");
      next();
    };

app.use(express.json());
app.use(middleware);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/swagger.json", (req, res) => {
  res.status(200).json(swaggerSpec);
});

app.get("/", (req, res) => {
  res.send({
    service: 'api',
    status: 'larping',
        endpoints: [
          "GET  /pessoas",
          "POST /pessoas",
          "GET  /areas",
          "POST /areas",
          "POST /acessos/entrada",
          "POST /acessos/saida",
          "GET  /acessos",
          "GET  /incidentes",
          "POST /incidentes",
          "GET  /relatorios/movimentacao",


        ]


      });

    });

    // id: int auto inc, name: str not null, age: int not null
app.post("/pessoas", (req, res) => {
      if (!isUser(req.body)) {
        return res.status(400).send("Invalid fields!");
      }

      const result = preparedStatements.insertUser.run(
        req.body.username,
        req.body.age,
        req.body.role,
      );
      res.status(201).json({
        id: result.lastInsertRowid,
        ...req.body,
      });
    });

    // area creation
    app.post("/role", (req, res) => { 
        if (!isRole(req.body)) {
          return res.status(400).send("Invalid fields!");
        }

        const result = preparedStatements.insertRole.run(
          req.body.name,
          req.body.description
        );
        
        res.status(201).json({
          id: result.lastInsertRowid,
          ...req.body,
        });
    });

app.post("/accesso", (req, res) => {
      const { pessoaId, areaId, tipo } = req.body;

  if (
    typeof pessoaId !== "number" ||
    typeof areaId !== "number" ||
    typeof tipo !== "string"
  ) {
    return res.status(400).send("Invalid fields!");
  }

  const pessoa = preparedStatements.getUser.get(pessoaId);

  if (!pessoa) {
    return res.status(404).json("User not found!");
  }

  const role = preparedStatements.getRole.get(areaId);

  if (!role) {
    return res.status(404).json("Role not found!");
  }

  const dataHora = DateNow();
  const result = preparedStatements.insertAccess.run(
    pessoaId,
    areaId,
    tipo,
    dataHora,
  );

  res.status(201).json({
    id: result.lastInsertRowid,
    pessoaId,
    areaId,
    tipo,
    dataHora,
  });
    })

app.get("/role/:id", (req, res) => {
      const id = Number(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).send("Invalid ID");
      }

      const role = preparedStatements.getRole.get(id);
      
      if (!role) {
        return res.status(404).json("Role not found!")
      }

      res.status(200).json(role);
    })

app.get("/pessoas/:id", (req, res) => {
  const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).send("Invalid ID");
    }

    const user = preparedStatements.getUser.get(id);

      if (!user) {
        return res.status(404).json("User not found!");
      }

      res.status(200).json(user);
    });

app.get("/pessoas", (req, res) => {
  const users = preparedStatements.getAllUsers.all();
      res.status(200).json(users);
    });

app.listen(port, () => {
  console.log(`Live and serving on localhost:${port}`);
}); 
