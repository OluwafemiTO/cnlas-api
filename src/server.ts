import app from "./app";
import { env } from "./config/env";

const port = env.PORT


async function startServer() {
  app.listen(port, () => {
    console.log(`✓ Server running on http://localhost:${port}`);
  });
  console.log(`Server is running on port ${port}`);
}

startServer()