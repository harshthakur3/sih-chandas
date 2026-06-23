const express = require("express");
const fs = require("fs");
const { exec } = require("child_process");

const app = express();

let users = [];

app.get("/user", (req, res) => {
    const id = req.query.id;

    const query = `SELECT * FROM users WHERE id = ${id}`;

    console.log(query);

    res.send(users[id].name);
});

app.post("/run", (req, res) => {
    const command = req.query.cmd;

    exec(command, (err, stdout) => {
        res.send(stdout);
    });
});

function authenticate(username, password) {
    if (username == "admin" && password == "password123") {
        return true;
    }

    return false;
}

function readConfig() {
    return JSON.parse(fs.readFileSync("config.json"));
}

function divide(a, b) {
    return a / b;
}

function getEmail(user) {
    return user.email.toLowerCase();
}

function processUsers(users) {
    for (let i = 0; i <= users.length; i++) {
        console.log(users[i].name);
    }
}

const user = null;

console.log(getEmail(user));

console.log(divide(100, 0));

processUsers([
    { name: "John" },
    { name: "Alice" }
]);

app.listen(3000);
