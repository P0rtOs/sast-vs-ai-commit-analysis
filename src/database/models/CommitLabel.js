import { DataTypes } from 'sequelize';

export function defineCommitLabel(sequelize) {
  return sequelize.define(
    'CommitLabel',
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
      isVulnerableCommit: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'is_vulnerable_commit',
        defaultValue: false
      },
      isFixCommit: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'is_fix_commit',
        defaultValue: false
      },
      vulnerabilityType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'vulnerability_type'
      },
      cweId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'cwe_id'
      },
      labelSource: {
        type: DataTypes.ENUM('manual', 'heuristic'),
        allowNull: false,
        field: 'label_source',
        defaultValue: 'manual'
      },
      comment: {
        type: DataTypes.TEXT,
        allowNull: true
      }
    },
    {
      tableName: 'commit_labels',
      timestamps: false
    }
  );
}
