const mongoose = require("mongoose");
const cors = require("cors");
mongoose
  .connect("mongodb://127.0.0.1:27017/cdac2025")
  .then(() => console.log("Connected!"));

const Schema = mongoose.Schema;
const BlogPost = new Schema({
  name: String,
  email: String,
  password: Number,
});
const MyModel = mongoose.model("users", BlogPost);

const express = require("express");
const app = express();
app.use(express.json());
app.use(cors());
app.get("/users", async (req, res) => {
  try {
    let answer = await MyModel.find();
    res.send(answer);
  } catch (error) {
    res.send(error);
  }
});    
app.post("/add-user", async (req, res) => {
  try {
    let record = new MyModel(req.body);
    await record.save();
    res.send("User added");
  } catch (error) {
    res.send(error);
  }
});
app.listen(3001);
