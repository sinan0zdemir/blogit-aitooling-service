const { DBGetListSequelizeCommand } = require("dbCommand");
const { sequelize, hexaLogger } = require("common");
const { Op } = require("sequelize");
const {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
} = require("models");

class DbListAimoderationfeedbackCommand extends DBGetListSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbListAimoderationfeedback";
    this.emptyResult = true;
    this.objectName = "aiModerationFeedbacks";
    this.serviceLabel = "blogit-aitooling-service";
    this.input.pagination = null;
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  // should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    for (const aiModerationFeedback of this.dbData.items) {
      // tarnspose dbData item
    }
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }

  async getCqrsJoins(item) {
    if (AiModerationFeedback.getCqrsJoins) {
      await AiModerationFeedback.getCqrsJoins(item);
    }
  }

  async executeQuery() {
    const input = this.input;
    let options = { where: this.whereClause };
    if (input.sortBy) options.order = input.sortBy ?? [["id", "ASC"]];

    options.include = this.buildIncludes();
    if (options.include && options.include.length == 0) options.include = null;

    if (!input.getJoins) {
      options.include = null;
    }

    let aiModerationFeedbacks = null;

    const selectList = this.getSelectList();
    if (selectList && selectList.length) {
      options.attributes = selectList;
    }

    aiModerationFeedbacks = await AiModerationFeedback.findAll(options);

    return aiModerationFeedbacks;
  }
}

const dbListAimoderationfeedback = (input) => {
  const dbGetListCommand = new DbListAimoderationfeedbackCommand(input);
  return dbGetListCommand.execute();
};

module.exports = dbListAimoderationfeedback;
