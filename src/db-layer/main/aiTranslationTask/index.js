const utils = require("./utils");

module.exports = {
  dbGetAitranslationtask: require("./dbGetAitranslationtask"),
  dbCreateAitranslationtask: require("./dbCreateAitranslationtask"),
  dbUpdateAitranslationtask: require("./dbUpdateAitranslationtask"),
  dbDeleteAitranslationtask: require("./dbDeleteAitranslationtask"),
  dbListAitranslationtasks: require("./dbListAitranslationtasks"),
  createAiTranslationTask: utils.createAiTranslationTask,
  getIdListOfAiTranslationTaskByField:
    utils.getIdListOfAiTranslationTaskByField,
  getAiTranslationTaskById: utils.getAiTranslationTaskById,
  getAiTranslationTaskAggById: utils.getAiTranslationTaskAggById,
  getAiTranslationTaskListByQuery: utils.getAiTranslationTaskListByQuery,
  getAiTranslationTaskStatsByQuery: utils.getAiTranslationTaskStatsByQuery,
  getAiTranslationTaskByQuery: utils.getAiTranslationTaskByQuery,
  updateAiTranslationTaskById: utils.updateAiTranslationTaskById,
  updateAiTranslationTaskByIdList: utils.updateAiTranslationTaskByIdList,
  updateAiTranslationTaskByQuery: utils.updateAiTranslationTaskByQuery,
  deleteAiTranslationTaskById: utils.deleteAiTranslationTaskById,
  deleteAiTranslationTaskByQuery: utils.deleteAiTranslationTaskByQuery,
};
