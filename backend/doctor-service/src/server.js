require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 8104;

app.listen(PORT, () => {
  console.log(`Doctor Service running on port ${PORT}`);
});
