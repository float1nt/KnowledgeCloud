import { createApp } from "./app.js";

const port = Number(process.env.PORT ?? 3001);

createApp().listen(port, "127.0.0.1", () => {
  process.stdout.write(
    `${JSON.stringify({ level: "info", event: "server.start", port })}\n`
  );
});
