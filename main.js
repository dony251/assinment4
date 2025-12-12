const path = require("node:path");
const fs = require("node:fs");
const express = require("express");

const port = 3000;
const app = express();

app.use(express.json());

// Helper Functions
function readUsers() {
    const data = fs.readFileSync(path.join(__dirname, "users.json"), "utf-8");
    return JSON.parse(data);
}

function writeUsers(data) {
    fs.writeFileSync(
        path.join(__dirname, "users.json"),
        JSON.stringify(data, null, 2)
    );
}

// 1️⃣ POST /user → Add User
app.post("/user", (req, res) => {
    const { name, age, email } = req.body;

    const users = readUsers();

    // Check email exists
    const exists = users.find(u => u.email === email);
    if (exists) {
        return res.status(400).json({ message: "Email already exists" });
    }

    const newUser = {
        id: users.length + 1,
        name,
        age,
        email
    };

    users.push(newUser);
    writeUsers(users);

    res.json({ message: "User added", user: newUser });
});

// 2️⃣ PATCH /user/:id → Update user
app.patch("/user/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, age, email } = req.body;

    const users = readUsers();
    const user = users.find(u => u.id === id);

    if (!user) return res.status(404).json({ message: "User not found" });

    if (name) user.name = name;
    if (age) user.age = age;
    if (email) user.email = email;

    writeUsers(users);
    res.json({ message: "User updated", user });
});

// 3️⃣ DELETE /user/:id → Delete user by id (id مطلوب)
app.delete("/user/:id", (req, res) => {
    const id = Number(req.params.id);

    const users = readUsers();
    const filtered = users.filter(u => u.id !== id);

    if (users.length === filtered.length) {
        return res.status(404).json({ message: "User not found" });
    }

    writeUsers(filtered);
    res.json({ message: "User deleted" });
});

// 4️⃣ GET /user/getByName?name=X → Get user by name
app.get("/user/getByName", (req, res) => {
    const { name } = req.query;

    if (!name) return res.status(400).json({ message: "Name query parameter is required" });

    const users = readUsers();
    const user = users.find(u => u.name.toLowerCase() === name.toLowerCase());

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
});

// 5️⃣ GET /user → Get all users
app.get("/user", (req, res) => {
    res.json(readUsers());
});

// 6️⃣ GET /user/filter?age=20 → Filter users by minimum age
app.get("/user/filter", (req, res) => {
    const minAge = Number(req.query.age);

    if (isNaN(minAge)) {
        return res.status(400).json({ message: "Age query parameter must be a number" });
    }

    const users = readUsers();
    const result = users.filter(u => u.age >= minAge);

    res.json(result);
});

// 7️⃣ GET /user/:id → Get user by ID
app.get("/user/:id", (req, res) => {
    const id = Number(req.params.id);

    const users = readUsers();
    const user = users.find(u => u.id === id);

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port} 🎉`);
});
