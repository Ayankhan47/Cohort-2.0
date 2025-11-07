import app from './src/app.js';
import connectDB from './src/Config/db.js';

connectDB();

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
