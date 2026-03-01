import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Auth Service Running 🚀");
});

app.listen(4001, () => {
  console.log("Auth service running on port 4001");
});