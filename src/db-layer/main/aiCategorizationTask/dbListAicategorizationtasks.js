const { DBGetListSequelizeCommand } = require("dbCommand");
const { sequelize, hexaLogger } = require("common");
const { Op } = require("sequelize");
const {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
} = require("models");

class DbListAicategorizationtasksCommand extends DBGetListSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbListAicategorizationtasks";
    this.emptyResult = true;
    this.objectName = "aiCategorizationTasks";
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
    for (const aiCategorizationTask of this.dbData.items) {
      // tarnspose dbData item
    }
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }

  async getCqrsJoins(item) {
    if (AiCategorizationTask.getCqrsJoins) {
      await AiCategorizationTask.getCqrsJoins(item);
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

    let aiCategorizationTasks = null;

    const selectList = this.getSelectList();
    if (selectList && selectList.length) {
      options.attributes = selectList;
    }

    aiCategorizationTasks = await AiCategorizationTask.findAll(options);

    return aiCategorizationTasks;
  }
}

const dbListAicategorizationtasks = (input) => {
  const dbGetListCommand = new DbListAicategorizationtasksCommand(input);
  return dbGetListCommand.execute();
};

module.exports = dbListAicategorizationtasks;
