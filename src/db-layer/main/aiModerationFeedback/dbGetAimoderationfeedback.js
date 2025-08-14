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

class DbGetAimoderationfeedbackCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, AiModerationFeedback);
    this.commandName = "dbGetAimoderationfeedback";
    this.nullResult = false;
    this.objectName = "aiModerationFeedback";
    this.serviceLabel = "blogit-aitooling-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (AiModerationFeedback.getCqrsJoins)
      await AiModerationFeedback.getCqrsJoins(data);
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

const dbGetAimoderationfeedback = (input) => {
  input.id = input.aiModerationFeedbackId;
  const dbGetCommand = new DbGetAimoderationfeedbackCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetAimoderationfeedback;
