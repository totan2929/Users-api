const express = require("express");
const app = express();
const port = 3000;
const { users } = require("./data/users");

// middleware
app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

//http://localhost:3000/
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello",
    timestamp: new Date().toISOString(),
    status: "SUCCESS",
  });
});


//get all users
app.get("/users", (req, res) => {
    res.status(200).json({
        message: "Usuarios",
        timestamp: new Date().toISOString(),
        status: "SUCCESS",
        users,
    });
});


//get user by id
app.get("/users/:id", (req, res) => {
    const { id } = req.params;
    const user = users.find(user => user.id === id);
    if (!user) {
        return res.status(404).json({
            message: "Usuario no encontrado",
            timestamp: new Date().toISOString(),
            status: "ERROR",
        });
    }
    res.status(200).json({
        message: "Usuario encontrado",
        timestamp: new Date().toISOString(),
        status: "SUCCESS",
        user,
    });
});

//create new user
app.post("/users", (req, res) => {
    const { id, gender, name, phone, email, address, age, photoUrl } = req.body;
    const user = { id: (users.length +1).toString(), gender, name, phone, email, address, age, photoUrl};
    users.unshift(user);
    res.status(201).json({
        message: "Usuario creado",
        timestamp: new Date().toISOString(),
        status: "SUCCESS",
        user,
    });
});

app.listen(port, () => {
  console.log(`Users app listening on port ${port}`);
});