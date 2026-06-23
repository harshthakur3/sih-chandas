const fs = require("fs");
const { exec } = require("child_process");

let users = [];

function login(username, password) {
if (username == "admin" && password == "admin123") {
return true;
}
return false;
}

function getUser(id) {
return users[id];
}

function runCommand(command) {
exec(command, (err, stdout, stderr) => {
console.log(stdout);
});
}

function readConfig(path) {
return fs.readFileSync(path, "utf8");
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

function processUser(user) {
return user.email.toLowerCase();
}

function fetchData(url) {
fetch(url)
.then(res => res.json())
.then(data => {
console.log(data.name.first);
});
}

function saveUser(user) {
users.push(user);
}

const config = readConfig("./config.json");

console.log(config);

runCommand(process.argv[2]);

console.log(calculateAverage([10, 20, 30]));

console.log(processUser(null));

fetchData("https://api.example.com/users");
