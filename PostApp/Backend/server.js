const dns = require("dns");
dns.setServers(["192.168.1.1"]);

require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB();

app.listen(3000, () => {
    console.log("Server is running on Port 3000");
})