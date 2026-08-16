import "dotenv/config";
import app from "./src/app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Galaxy Fitness API (local dev) listening on http://localhost:${PORT}`);
});
