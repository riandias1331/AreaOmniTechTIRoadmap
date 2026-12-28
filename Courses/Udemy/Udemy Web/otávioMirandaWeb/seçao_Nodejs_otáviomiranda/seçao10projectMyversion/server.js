const express = require("express");
const app = express();
const port =  3333

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const routes = require("./routes");
app.use(routes);

const mongoose = require("mongoose");
mongoose.connect('mongodb+srv://rian:galoucura@cluster0.jmxwbev.mongodb.net/myprojecttestudemynode?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => {
        console.log("MongoDB connected successfully");
        app.emit("connected");
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err);
    });

app.on("connected", () => {
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
})