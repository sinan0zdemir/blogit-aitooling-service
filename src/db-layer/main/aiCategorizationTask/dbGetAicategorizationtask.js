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

class DbGetAicategorizationtaskCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, AiCategorizationTask);
    this.commandName = "dbGetAicategorizationtask";
    this.nullResult = false;
    this.objectName = "aiCategorizationTask";
    this.serviceLabel = "blogit-aitooling-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (AiCategorizationTask.getCqrsJoins)
      await AiCategorizationTask.getCqrsJoins(data);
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

const dbGetAicategorizationtask = (input) => {
  input.id = input.aiCategorizationTaskId;
  const dbGetCommand = new DbGetAicategorizationtaskCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetAicategorizationtask;
