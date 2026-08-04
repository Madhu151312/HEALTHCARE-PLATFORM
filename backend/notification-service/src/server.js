require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 8105;

app.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
});
