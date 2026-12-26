import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  type: { type: String, enum: ["SOS_DEMO"], default: "SOS_DEMO" },
  message: { type: String, maxlength: 300, default: "User activated the SafeHer SOS demo." },
  location: { latitude: Number, longitude: Number },
  deliveryStatus: { type: String, enum: ["NOT_SENT_DEMO"], default: "NOT_SENT_DEMO" }
}, { timestamps: true });

export default mongoose.model("Alert", alertSchema);
