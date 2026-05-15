const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs'); // File system module

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, 'public')));

let port = 3000;
app.listen(port, () => {
    console.log("Server is running on port 3000");
});

app.get('/po/:username', (req, res) => {
    const user = req.params.username;
    // JSON file read karna
    const rawData = fs.readFileSync('data.json');
    const allUsersData = JSON.parse(rawData);

    // 3. Check karna ki ye user hamare data mein hai ya nahi
    const userData = allUsersData[user];
    
    if (userData) {
        // Agar user mila, toh home.ejs render karo
        res.render('home', { data: userData });
    } else {
        // Agar user nahi mila, toh error message do
        res.status(404).send("User Not Found! Bhai ye naam data.json mein nahi hai.");
    }
});

app.get('/po/:username/tech', (req, res) => {
    const user = req.params.username;
    const allData = JSON.parse(fs.readFileSync('data.json'));
    const userData = allData[user];

    if (userData) {
        // Yahan 'tech' aapki nayi EJS file ka naam hai
        res.render('tech', { data: userData }); 
    } else {
        res.status(404).send("User not found");
    }
});

app.get('/po/:username/starproject', (req, res) => {
    const user = req.params.username;
    const allData = JSON.parse(fs.readFileSync('data.json'));
    const userData = allData[user];

    if (userData) {
        // Hum starProject ka data bhej rahe hain
        res.render('starproject', { data: userData });
    } else {
        res.status(404).send("User not found");
    }
});

app.get('/po/:username/youtube', (req, res) => {
    const user = req.params.username;
    const userData = JSON.parse(fs.readFileSync('data.json'))[user];
    userData ? res.render('youtube', { data: userData }) : res.status(404).send("Not Found");
});


app.get('/po/:username/achievements', (req, res) => {
    const user = req.params.username;
    const userData = JSON.parse(fs.readFileSync('data.json'))[user];
    userData ? res.render('achievements', { data: userData }) : res.status(404).send("Not Found");
});