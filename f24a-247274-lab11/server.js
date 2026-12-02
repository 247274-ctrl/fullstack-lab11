import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const ROLL = "247274";
const PRICE = 84;

app.use(cors());
app.use(express.json());

const boltSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  boxes: { type: Number, required: true, min: 1 }
}, { timestamps: true });

const Bolt = mongoose.model("Bolt", boltSchema);

function reply(res, status, data) {
  return res.status(status).json({ roll: ROLL, ...data });
}

app.get("/", (req, res) => {
  reply(res, 200, { message: "Bolt Counter API is running." });
});

app.get("/bolts", async (req, res) => {
  try {
    const bolts = await Bolt.find().sort({ createdAt: 1 });
    const totalBoxes = bolts.reduce((sum, item) => sum + item.boxes, 0);
    reply(res, 200, { bolts, totalBoxes, money: totalBoxes * PRICE, price: PRICE });
  } catch (error) {
    reply(res, 500, { message: "Could not load the counter." });
  }
});

app.post("/bolts", async (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  const boxes = req.body.boxes;

  if (!name) return reply(res, 400, { message: "Type a name." });
  if (boxes === "" || boxes === null || boxes === undefined || typeof boxes !== "number" || !Number.isFinite(boxes) || boxes < 1) {
    return reply(res, 400, { message: "Type a number." });
  }

  try {
    const existing = await Bolt.findOne({ name: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") });
    if (existing) return reply(res, 409, { message: "That name is already on the counter. Use Change." });
    const sale = await Bolt.create({ name, boxes });
    reply(res, 201, { message: "Sale added.", sale });
  } catch (error) {
    reply(res, 500, { message: "Could not add the sale." });
  }
});

app.put("/bolts/:name", async (req, res) => {
  const name = typeof req.params.name === "string" ? req.params.name.trim() : "";
  const boxes = req.body.boxes;
  if (!name) return reply(res, 400, { message: "Type a name." });
  if (boxes === "" || boxes === null || boxes === undefined || typeof boxes !== "number" || !Number.isFinite(boxes) || boxes < 1) {
    return reply(res, 400, { message: "Type a number." });
  }
  try {
    const sale = await Bolt.findOneAndUpdate(
      { name: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
      { boxes }, { new: true, runValidators: true }
    );
    if (!sale) return reply(res, 404, { message: "That name is not on the counter." });
    reply(res, 200, { message: "Sale changed.", sale });
  } catch (error) {
    reply(res, 500, { message: "Could not change the sale." });
  }
});

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/boltshop")
  .then(() => {
    console.log("MongoDB connected: boltshop");
    app.listen(PORT, () => console.log(`Express server running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
