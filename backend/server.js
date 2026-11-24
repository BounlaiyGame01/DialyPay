const express = require("express");

const app = express();
const port = 3000;



app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/user/", (req, res) => {
    const userId = parseInt(req.params.id);
    const users = user.find(u => u.id === userId);

    if (users) {
        res.json(users);
    } else {        res.status(404).json({ error: "User not found" });
    }
});

app.put("/api/user/:id", (req, res) => {
    const userId = parseInt(req.params.id);
    const users = user.find(u => u.id === userId);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
