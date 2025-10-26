import mongoose from "mongoose";

// Alag-alag form ke liye dynamic schema (kyunki keys alag hain)
const genericFormSchema = new mongoose.Schema({}, { strict: false, _id: false });

const formsSchema = new mongoose.Schema({
  HomeEnergy: { type: genericFormSchema, default: {} },
  Transport: { type: genericFormSchema, default: {} },
  Food: { type: genericFormSchema, default: {} },
  Consumption: { type: genericFormSchema, default: {} },
  Waste: { type: genericFormSchema, default: {} },
  Offset: { type: genericFormSchema, default: {} },
}, { _id: false });

const footprintSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  forms: { type: formsSchema, default: {} },
  totalFootprint: { type: Number, default: 0 },
  isComplete: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Footprint || mongoose.model("Footprint", footprintSchema);
