require("dotenv").config();

var express = require("express");

var ConnectToDataBase = require("./database/db");

var cors = require("cors");

var dataRoute = require("./routes/data-route");

var app = express();

ConnectToDataBase();

app.use(express.json());
app.use(cors());

app.use("/api/datas", dataRoute);

var PORT = process.env.PORT || 2025;
app.listen(PORT, () => {
    console.log("server is running");
    
});
