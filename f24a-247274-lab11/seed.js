import mongoose from "mongoose";

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  boxes: { type: Number, required: true, min: 1 }
}, { timestamps: true });
const Bolt = mongoose.model("Bolt", schema);

try {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/boltshop");
  await Bolt.deleteMany({});
  await Bolt.insertMany([
    { name: "Raza", boxes: 2 },
    { name: "Noor", boxes: 1 },
    { name: "Bilal", boxes: 4 }
  ]);
  console.log("Morning counter seeded: Raza 2, Noor 1, Bilal 4.");
} catch (error) {
  console.error("Seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
