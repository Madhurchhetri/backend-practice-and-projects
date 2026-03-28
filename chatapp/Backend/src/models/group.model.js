import mongoose from "mongoose";

const groupSchema = new mongoose.Schema({
  name: String,
  members: [String]
});

export default mongoose.model("Group", groupSchema);