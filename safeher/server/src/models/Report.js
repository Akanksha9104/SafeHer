import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  category: { type: String, enum: ["Harassment", "Unsafe area", "Transport", "Other"], default: "Other" },
  location: {
    latitude: Number,
    longitude: Number,
    label: { type: String, maxlength: 200 }
  },
  status: { type: String, enum: ["Received", "Under review", "Resolved"], default: "Received" }
}, { timestamps: true });

export default mongoose.model("Report", reportSchema);
