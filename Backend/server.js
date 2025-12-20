const app = require('./src/app.js');
const connectDB = require('./src/DB/db.js');
require('dotenv').config();
const PORT = process.env.PORT || 3000;

connectDB();


app.listen(PORT, () => {
    console.log(`Server is running on port localhost:${PORT}`);
});