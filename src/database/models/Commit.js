import { DataTypes } from 'sequelize';

export function defineCommit(sequelize) {
  return sequelize.define(
    'Commit',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      repositoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'repository_id'
      },
      hash: {
        type: DataTypes.STRING,
        allowNull: false
      },
      parentHash: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'parent_hash'
      },
      author: {
        type: DataTypes.STRING,
        allowNull: false
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      diffText: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'diff_text'
      },
      filesChangedCount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'files_changed_count',
        defaultValue: 0
      }
    },
    {
      tableName: 'commits',
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ['repository_id', 'hash']
        }
      ]
    }
  );
}
