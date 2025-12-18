const express = require('express');
const app = express();

// For this to happen (handle JSON body), we must use this:
app.use(express.json()); 

let todos = [
  { id: 1, task: "Learn Express", done: false },
  { id: 2, task: "Build a todo app", done: false }
];

// 1) GET - Read all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// 2) POST - Create a new todo
app.post('/todos', (req, res) => {
  const { task } = req.body;
  const newTodo = {
    id: todos.length + 1,
    task,
    done: false
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// 3) PUT - Update a todo (replace fields)
app.put('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { task, done } = req.body;

  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }
  // For this to happen (update fields), we must assign new values
  todo.task = task !== undefined ? task : todo.task;
  todo.done = done !== undefined ? done : todo.done;
  res.json(todo);
});

// 4) DELETE - Delete a todo
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Todo not found" });
  }

  const deleted = todos.splice(index, 1);
  res.json({ message: "Deleted", todo: deleted[0] });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
