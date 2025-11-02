import app from "./app";

const port = process.env.PORT ?? 3000


async function startServer() {
  app.listen(port, () => {
    console.log(`✓ Server running on http://localhost:${port}`);
  });
  console.log(`Server is running on port ${port}`);
}

startServer()