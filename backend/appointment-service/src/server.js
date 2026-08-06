require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 8102;

app.listen(PORT, () => {
  console.log(`appointment Service running on port ${PORT}`);
});
