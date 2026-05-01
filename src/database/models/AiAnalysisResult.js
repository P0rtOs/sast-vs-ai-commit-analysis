import { DataTypes } from 'sequelize';

export function defineAiAnalysisResult(sequelize) {
  return sequelize.define(
    'AiAnalysisResult',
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
      modelName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'model_name'
      },
      promptVersion: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'prompt_version'
      },
      detectedVulnerability: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'detected_vulnerability'
      },
      predictedType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'predicted_type'
      },
      riskLevel: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'risk_level'
      },
      confidenceText: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'confidence_text'
      },
      explanation: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      rawResponse: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'raw_response'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      }
    },
    {
      tableName: 'ai_analysis_results',
      updatedAt: false
    }
  );
}
