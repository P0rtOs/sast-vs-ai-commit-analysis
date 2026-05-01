import { sequelize } from '../sequelize.js';
import { defineAiAnalysisResult } from './AiAnalysisResult.js';
import { defineCommit } from './Commit.js';
import { defineCommitFile } from './CommitFile.js';
import { defineCommitLabel } from './CommitLabel.js';
import { defineRepository } from './Repository.js';
import { defineSastAnalysisResult } from './SastAnalysisResult.js';

export const Repository = defineRepository(sequelize);
export const Commit = defineCommit(sequelize);
export const CommitFile = defineCommitFile(sequelize);
export const CommitLabel = defineCommitLabel(sequelize);
export const AiAnalysisResult = defineAiAnalysisResult(sequelize);
export const SastAnalysisResult = defineSastAnalysisResult(sequelize);

Repository.hasMany(Commit, {
  foreignKey: 'repositoryId',
  as: 'commits',
  onDelete: 'CASCADE'
});
Commit.belongsTo(Repository, {
  foreignKey: 'repositoryId',
  as: 'repository'
});

Commit.hasMany(CommitFile, {
  foreignKey: 'commitId',
  as: 'files',
  onDelete: 'CASCADE'
});
CommitFile.belongsTo(Commit, {
  foreignKey: 'commitId',
  as: 'commit'
});

Commit.hasOne(CommitLabel, {
  foreignKey: 'commitId',
  as: 'label',
  onDelete: 'CASCADE'
});
CommitLabel.belongsTo(Commit, {
  foreignKey: 'commitId',
  as: 'commit'
});

Commit.hasMany(AiAnalysisResult, {
  foreignKey: 'commitId',
  as: 'aiAnalysisResults',
  onDelete: 'CASCADE'
});
AiAnalysisResult.belongsTo(Commit, {
  foreignKey: 'commitId',
  as: 'commit'
});

Commit.hasMany(SastAnalysisResult, {
  foreignKey: 'commitId',
  as: 'sastAnalysisResults',
  onDelete: 'CASCADE'
});
SastAnalysisResult.belongsTo(Commit, {
  foreignKey: 'commitId',
  as: 'commit'
});

export const models = {
  Repository,
  Commit,
  CommitFile,
  CommitLabel,
  AiAnalysisResult,
  SastAnalysisResult
};
