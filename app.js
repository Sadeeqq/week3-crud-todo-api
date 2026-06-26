const express = require('express');
const app = express();
require('dotenv').config();
//middleware
app.use(express.json());

//fake data
let todos = [
    { id: 1, task: "learn node.js", completed: false },
    { id: 2, task: "do assignment", completed: false },
    { id: 3, task: "learn express.js", completed: true },
    { id: 4, task: "do vid", completed: true },
];

//
app.get('/todos', (req, res) => {
    res.status(200).json(todos); //send array as json
});

//create todo
app.post('/todos', (req, res) => {
    const {task} = req.body;
    if(!task) {
        return res.status(400).json({error: 'task is needed'});
    }
    const newtodo = {id: todos.length + 1, ...req.body};
    todos.push(newtodo);
    res.status(201).json(newtodo);
});

//patch update -partial
app.patch('/todos/:id', (req, res) => {
    const todo =todos.find((t) => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).json({message: 'todo not found'});
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});

//get single read
app.get('/todos/:id', (req, res) => {
    const todo =todos.find((t) => t.id === parseInt(req.params.id));
    res.status(200).json(todo); //send array as json
});

//get only active
app.get('/todos/active', (req, res) => {
    const activeTodos = todos.filter((t) => t.completed === false);
    res.status(200).json(activeTodos); //send array as json
});

//del remove
app.delete('/todos/:id', (req, res) => {
    const  id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter((t) => t.id !== id);
    if (todos.length === initialLength)
        return res.status(400).json({error: 'not found'});
    res.status(204).send();
});

app.use((err, req, res, next) => {
    res.status(500).json({error: 'server error'});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});