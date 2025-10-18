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




app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});