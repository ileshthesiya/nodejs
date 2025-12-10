const express = require("express");
const app = express();
require("dotenv").config();
const mongoose = require("mongoose")
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.use(require("./Routes"))

mongoose.connect(process.env.DB_URL)
    .then(() => {
        console.log("Database connected successfully.")
        const port = process.env.PORT || 5000
        app.listen(port, () => {
            console.log(`Server is listening on ${port} port.`)
        })
    })
    .catch((err) => {
        console.log("Mongodb Database not connected.", err)
    })
