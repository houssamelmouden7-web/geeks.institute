const express = require("express");
const router = express.Router();

const todos = [];

router.get("/", (req, res) => {
  res.status(200).json(todos);
});

router.post("/", (req, res) => {
  const { title, completed } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTodo = {
    id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
    title,
    completed: completed || false,
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "To-do item not found" });
  }

  todos[index] = {
    id: todos[index].id,
    title: req.body.title !== undefined ? req.body.title : todos[index].title,
    completed:
      req.body.completed !== undefined
        ? req.body.completed
        : todos[index].completed,
  };

  res.status(200).json(todos[index]);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "To-do item not found" });
  }

  todos.splice(index, 1);
  res.status(200).json({ message: "To-do item deleted successfully" });
});

module.exports = router;