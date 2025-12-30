import app from "./app";
import dotenv from 'dotenv';
dotenv.config();

const port = process.env.PORT


async function startServer() {
  app.listen(port, () => {
    console.log(`✓ Server running on http://localhost:${port}`);
  });
  console.log(`Server is running on port ${port}`);
}

startServer()