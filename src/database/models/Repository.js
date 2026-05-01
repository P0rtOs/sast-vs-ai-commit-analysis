import { DataTypes } from 'sequelize';

export function defineRepository(sequelize) {
  return sequelize.define(
    'Repository',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      url: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      defaultBranch: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'default_branch',
        defaultValue: 'main'
      },
      platform: {
        type: DataTypes.ENUM('GitHub', 'GitLab'),
        allowNull: false
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      }
    },
    {
      tableName: 'repositories',
      updatedAt: false
    }
  );
}
