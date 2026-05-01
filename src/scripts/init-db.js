import { initializeDatabase, sequelize } from '../database/index.js';

await initializeDatabase();

console.log(`Database initialized: ${sequelize.options.storage}`);

await sequelize.close();
