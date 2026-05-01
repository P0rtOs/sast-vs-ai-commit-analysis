import { Sequelize } from 'sequelize';

const storage = process.env.DB_STORAGE || 'data/database.sqlite';

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage,
  logging: process.env.DB_LOGGING === 'true' ? console.log : false,
  define: {
    underscored: true,
    freezeTableName: true
  }
});
