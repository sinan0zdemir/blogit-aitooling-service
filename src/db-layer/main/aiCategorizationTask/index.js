const utils = require("./utils");

module.exports = {
  dbGetAicategorizationtask: require("./dbGetAicategorizationtask"),
  dbCreateAicategorizationtask: require("./dbCreateAicategorizationtask"),
  dbUpdateAicategorizationtask: require("./dbUpdateAicategorizationtask"),
  dbDeleteAicategorizationtask: require("./dbDeleteAicategorizationtask"),
  dbListAicategorizationtasks: require("./dbListAicategorizationtasks"),
  createAiCategorizationTask: utils.createAiCategorizationTask,
  getIdListOfAiCategorizationTaskByField:
    utils.getIdListOfAiCategorizationTaskByField,
  getAiCategorizationTaskById: utils.getAiCategorizationTaskById,
  getAiCategorizationTaskAggById: utils.getAiCategorizationTaskAggById,
  getAiCategorizationTaskListByQuery: utils.getAiCategorizationTaskListByQuery,
  getAiCategorizationTaskStatsByQuery:
    utils.getAiCategorizationTaskStatsByQuery,
  getAiCategorizationTaskByQuery: utils.getAiCategorizationTaskByQuery,
  updateAiCategorizationTaskById: utils.updateAiCategorizationTaskById,
  updateAiCategorizationTaskByIdList: utils.updateAiCategorizationTaskByIdList,
  updateAiCategorizationTaskByQuery: utils.updateAiCategorizationTaskByQuery,
  deleteAiCategorizationTaskById: utils.deleteAiCategorizationTaskById,
  deleteAiCategorizationTaskByQuery: utils.deleteAiCategorizationTaskByQuery,
};
