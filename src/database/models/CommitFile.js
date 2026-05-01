import { DataTypes } from 'sequelize';

export function defineCommitFile(sequelize) {
  return sequelize.define(
    'CommitFile',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      commitId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'commit_id'
      },
      filePath: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'file_path'
      },
      changeType: {
        type: DataTypes.ENUM('added', 'modified', 'deleted'),
        allowNull: false,
        field: 'change_type'
      },
      diffFragment: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'diff_fragment'
      }
    },
    {
      tableName: 'commit_files',
      timestamps: false
    }
  );
}
