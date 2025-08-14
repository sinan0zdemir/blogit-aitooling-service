const { sequelize } = require("common");
const { Op } = require("sequelize");
const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { hexaLogger } = require("common");

const {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
} = require("models");

const { DBGetSequelizeCommand } = require("dbCommand");

class DbGetAimoderationtaskCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, AiModerationTask);
    this.commandName = "dbGetAimoderationtask";
    this.nullResult = false;
    this.objectName = "aiModerationTask";
    this.serviceLabel = "blogit-aitooling-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (AiModerationTask.getCqrsJoins)
      await AiModerationTask.getCqrsJoins(data);
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async checkEntityOwnership(entity) {
    return true;
  }

  async transposeResult() {
    // transpose dbData
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }
}

const dbGetAimoderationtask = (input) => {
  input.id = input.aiModerationTaskId;
  const dbGetCommand = new DbGetAimoderationtaskCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetAimoderationtask;
