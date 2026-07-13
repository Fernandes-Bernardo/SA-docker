import express from "express";
import sqlite from "better-sqlite3";
import type { User } from "./types/user.ts";
import { isUser } from "./types/user.ts";
import db from "./db.ts";
import { preparedStatements } from "./db.ts";

const port = 3000;
const app = express();

//middleware can implement futher functions such as session handling..

const middleware = function (req, res, next) {
  console.log("access detected ");
  next();
};

app.use(express.json());
app.use(middleware);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// id: int auto inc, name: str not null, age: int not null
app.post("/users/:add", (req, res) => {
  if (!isUser(req.body)) {
    return res.status(400).send("Invalid fields!");
  }

  const result = preparedStatements.insertUser.run(
    req.body.username,
    req.body.age,
  );
  res.status(201).json({
    id: result.lastInsertRowid,
    ...req.body,
  });
});

app.get("/user/:id", (req, res) => {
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

app.get("/user", (req, res) => {
  const users = preparedStatements.getAllUsers.all();

  res.status(200).json(users);
});

app.listen(port, () => {
  console.log(`Live and serving on localhost:${port}`);
});