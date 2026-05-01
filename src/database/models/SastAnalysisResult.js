import { DataTypes } from 'sequelize';

export function defineSastAnalysisResult(sequelize) {
  return sequelize.define(
    'SastAnalysisResult',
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
      toolName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'tool_name'
      },
      ruleId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'rule_id'
      },
      severity: {
        type: DataTypes.STRING,
        allowNull: true
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      filePath: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'file_path'
      },
      lineNumber: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'line_number'
      },
      detectedVulnerability: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'detected_vulnerability',
        defaultValue: false
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      }
    },
    {
      tableName: 'sast_analysis_results',
      updatedAt: false
    }
  );
}
