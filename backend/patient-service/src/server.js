require("./tracing");

require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 8106;

app.listen(PORT, () => {
  console.log(`Patient Service running on port ${PORT}`);
});
