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

class DbGetAitranslationtaskCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, AiTranslationTask);
    this.commandName = "dbGetAitranslationtask";
    this.nullResult = false;
    this.objectName = "aiTranslationTask";
    this.serviceLabel = "blogit-aitooling-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (AiTranslationTask.getCqrsJoins)
      await AiTranslationTask.getCqrsJoins(data);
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

const dbGetAitranslationtask = (input) => {
  input.id = input.aiTranslationTaskId;
  const dbGetCommand = new DbGetAitranslationtaskCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetAitranslationtask;
