import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: String,
    category: String,
    location: String,
    stage: String,
    employees: Number,
    website: String
  },
  { timestamps: true }
);

export default mongoose.model("Company", companySchema);