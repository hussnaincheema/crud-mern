const express = require("express");
const databaseConnection = require("./database");
const bookRouter = require("./Routes/book.routes");

//Database
databaseConnection();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send("Hello World, How are you?");
});

app.use("/book", bookRouter);

app.listen(PORT, () => {
  console.log(`Port listening on ${PORT}`);
});
