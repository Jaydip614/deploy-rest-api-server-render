const express = require("express");

const app = express()

const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json())

// sample data (fake database)
let users = [
    {
        id: 1,
        name: "Jaydip"
    },
    {
        id: 2,
        name: "Vivek"
    }
]

// GET root
app.get("/", (req, res) => {
    res.send("This is REST API Server by Jedy614")
})

// GET all users
app.get("/users", (req, res) => {
    res.json(users);
})

// GET user by id
app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id == id)

    if(!user){
        return res.status(404).json({message: "User not found"})
    }

    res.json(user)
})

// POST create user
app.post("/users", (req, res) => {
    const newUser = {
        "id": users.length + 1,
        "name": req.body.name
    }

    users.push(newUser)
    res.status(201).json(newUser)
})

// PUT update user
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });

  user.name = req.body.name;
  res.json(user);
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  users = users.filter(u => u.id !== Number(req.params.id));
  res.status(204).send();
});

// START the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})