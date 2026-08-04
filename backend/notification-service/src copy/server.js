require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 8103;

app.listen(PORT, () => {
  console.log(`notification Service running on port ${PORT}`);
});
