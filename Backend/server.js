require('dotenv').config();
const app = require('./src/app.js');
const connectDB = require('./src/DB/db.js');

const PORT = process.env.PORT || 3000;

connectDB();

console.log("ENV CHECK:", process.env.IMAGE_PRIVATE_KIT);
app.listen(PORT, () => {
    console.log(`Server is running on port localhost:${PORT}`);
});