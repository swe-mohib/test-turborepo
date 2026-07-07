import "dotenv/config";
import express from "express";
import { prisma } from "@repo/db";

const app = express();
app.use(express.json());

const PORT = 5000;

app.get("/", async (req, res) => {
  const user = await prisma.user.findFirst({});
  res.json({
    success: true,
    message: "User registerd successfully!",
    email: user?.email,
  });
});

app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  const user = await await prisma.user.create({
    data: {
      email,
      password,
    },
  });
  res.json({
    success: true,
    message: "User registerd successfully!",
    user_id: user.id,
  });
});

app.listen(5000, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
