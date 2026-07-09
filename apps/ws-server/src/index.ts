import "dotenv/config";
import express from "express";
import { prisma } from "@repo/db";
import { WebSocketServer } from "ws";

const PORT = 4000;
const app = express();
const httpServer = app.listen(PORT);

const wss = new WebSocketServer({ server: httpServer });

wss.on("connection", async function connection(ws) {
  ws.on("error", console.error);

  ws.on("message", function message(data, isBinary) {
    wss.clients.forEach(function each(client) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data, { binary: isBinary });
      }
    });
  });

  const user = await prisma.user.findFirst({});

  ws.send(`UserId:${user.id}`);
  ws.send(`Email:${user.email}`);
});
