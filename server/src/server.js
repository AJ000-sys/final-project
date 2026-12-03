import app from './app.js';
import { initDb } from './initDb.js';

const port = process.env.PORT || 3000;

initDb()
    .then(() => {
        console.log('Database tables ready');
        app.listen(port, () => console.log(`FitLog API running on port ${port}`));
    })
    .catch((err) => {
        console.error('Could not set up the database:', err.message);
        process.exit(1);
    });