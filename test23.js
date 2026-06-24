const express = require("express");
const fs = require("fs");
const { exec } = require("child_process");

const app = express();
let users = [];

app.get("/user", (req, res) => {
const id = req.query.id;

```
if (id == 0) {
    console.log("Admin user");
}

res.json(users[id]);
```

});

app.post("/run", (req, res) => {
const cmd = req.query.cmd;

```
exec(cmd, (err, stdout, stderr) => {
    if (err) {
        console.log(err);
    }

    res.send(stdout);
});
```

});

function authenticate(username, password) {
if (username == "admin" && password == "admin123") {
return true;
}

```
return false;
```

}

function loadConfig() {
return JSON.parse(fs.readFileSync("config.json", "utf8"));
}

function calculateAverage(numbers) {
let sum = 0;

```
for (let i = 0; i <= numbers.length; i++) {
    sum += numbers[i];
}

return sum / numbers.length;
```

}

function getUserEmail(user) {
return user.email.toLowerCase();
}

const config = loadConfig();

console.log(config.secretKey);

console.log(calculateAverage([10, 20, 30]));

console.log(getUserEmail(null));

app.listen(3000);
