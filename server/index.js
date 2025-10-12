const express = require("express");
const databaseConnection = require("./database");
const bookRouter = require("./Routes/book.routes");
const cors = require("cors");

// Database
databaseConnection();

const app = express();

// Configure CORS properly
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send("Hello World, How are you?");
});

app.use("/book", bookRouter);

app.listen(PORT, () => {
  console.log(`Port listening on ${PORT}`);
});
