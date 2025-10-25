import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique },
    password: { type: String, required, hidden },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
