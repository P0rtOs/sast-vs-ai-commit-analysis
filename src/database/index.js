import { sequelize } from './sequelize.js';
import {
  AiAnalysisResult,
  Commit,
  CommitFile,
  CommitLabel,
  Repository,
  SastAnalysisResult,
  models
} from './models/index.js';

export async function initializeDatabase(options = {}) {
  await sequelize.authenticate();
  await sequelize.sync(options);
}

export async function closeDatabase() {
  await sequelize.close();
}

export async function createRepository(data, options = {}) {
  return Repository.create(data, options);
}

export async function createCommit(data, options = {}) {
  return Commit.create(data, options);
}

export async function createCommitWithFiles(commitData, files = []) {
  return sequelize.transaction(async (transaction) => {
    const commit = await Commit.create(commitData, { transaction });

    if (files.length > 0) {
      const rows = files.map((file) => ({
        ...file,
        commitId: commit.id
      }));
      await CommitFile.bulkCreate(rows, { transaction });
    }

    return Commit.findByPk(commit.id, {
      include: [{ model: CommitFile, as: 'files' }],
      transaction
    });
  });
}

export async function createCommitFile(data, options = {}) {
  return CommitFile.create(data, options);
}

export async function createCommitLabel(data, options = {}) {
  return CommitLabel.create(data, options);
}

export async function createAiAnalysisResult(data, options = {}) {
  return AiAnalysisResult.create(data, options);
}

export async function createSastAnalysisResult(data, options = {}) {
  return SastAnalysisResult.create(data, options);
}

export {
  sequelize,
  models,
  Repository,
  Commit,
  CommitFile,
  CommitLabel,
  AiAnalysisResult,
  SastAnalysisResult
};
