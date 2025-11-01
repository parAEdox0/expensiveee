import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique },
    password: { type: String, required, hidden },
    expenses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Expense" 
    }
  ]
  },
  { timestamps: true }
);

export const User =  mongoose.model("User", userSchema);
