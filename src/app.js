const express = require("express");

let app = express();

app.use("/", (req, res) => {
    console.log("Hello from server!")
});

app.use("/welcome", (req, res) => {
    console.log("Welcome to the devTinder!")
});

app.listen(3000, () => {
    console.log(`Server is running on http//:localhost:3000`);
})