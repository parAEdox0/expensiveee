import express from "express";
import "dotenv/config";
import mongoose from "mongoose";

const app = express();

app.get("/", (req, res) => {
  res.render(/home/paraedox/Programming/MERN/expensiveee/server/templates/index.html);
});

mongoose
  .connect(process.env.MONGOOSE_CONNECTION_URI)
  .then(() => console.log("db successfully connected"))
  .then(() =>
    app.listen(process.env.PORT, () => {
      console.log(
        `Server successfully running on http://localhost:${process.env.PORT}`
      );
    })
  )
  .catch((err) => console.log(err));
