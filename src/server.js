const express = require("express");
const mongoose = require("mongoose");
const route = require("./routes/router");

const app = express();

app.use((req, res, next) => {
  // res.send("Middleware 1");
  next();
});

app.use((req, res, next) => {
  // res.send("Middleware 2");
  next();
});

app.use(express.json());
app.use("/", route);

//DB Connection
mongoose
  .connect(
    "mongodb+srv://goyalsejal1234:Sejal78983@cluster0.vkauagt.mongodb.net/Blog_Management",
  )
  .then(() => console.log("MongoDB connected Successfully"))
  .catch((err) => console.log(err, "DB connection failed"));
app.listen(4000, (err) =>
  err ? console.log(err) : console.log("Server is running at port 4000"),
);
