import net from "net";
import { Request } from "./core/request";
import { Response } from "./core/response";
import { Router } from "./router/router";

const app = new Router();

app.use((req, res, next) => {
  console.log(`[LOG] Incoming ${req.method} request to ${req.path}`);
  next();
});

app.use((req, res, next) => {
  if (req.headers["authorization"] === "secret-token") {
    (req as any).user = { name: "Admin" };
    next();
  } else {
    res.status(401).json({ error: "Unauthorized" });
  }
});

app.get("/dashboard", (req, res) => {
  const user = (req as any).user;
  res.status(200).json({ message: `Welcome ${user.name}` });
});

const server = net.createServer((socket) => {
  socket.on("data", (data) => {
    // Parse the raw strings
    const req = new Request(data.toString());
    const res = new Response(socket);

    // Hand the objects over to the router engine
    app.handle(req, res);
  });
});

server.listen(3000, () => {
  console.log("Framework running on port 3000");
});
