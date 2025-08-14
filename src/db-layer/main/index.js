const aiModerationTaskFunctions = require("./aiModerationTask");
const aiCategorizationTaskFunctions = require("./aiCategorizationTask");
const aiTranslationTaskFunctions = require("./aiTranslationTask");
const aiModerationFeedbackFunctions = require("./aiModerationFeedback");

module.exports = {
  // main Database
  // AiModerationTask Db Object
  dbGetAimoderationtask: aiModerationTaskFunctions.dbGetAimoderationtask,
  dbCreateAimoderationtask: aiModerationTaskFunctions.dbCreateAimoderationtask,
  dbUpdateAimoderationtask: aiModerationTaskFunctions.dbUpdateAimoderationtask,
  dbDeleteAimoderationtask: aiModerationTaskFunctions.dbDeleteAimoderationtask,
  dbListAimoderationtasks: aiModerationTaskFunctions.dbListAimoderationtasks,
  createAiModerationTask: aiModerationTaskFunctions.createAiModerationTask,
  getIdListOfAiModerationTaskByField:
    aiModerationTaskFunctions.getIdListOfAiModerationTaskByField,
  getAiModerationTaskById: aiModerationTaskFunctions.getAiModerationTaskById,
  getAiModerationTaskAggById:
    aiModerationTaskFunctions.getAiModerationTaskAggById,
  getAiModerationTaskListByQuery:
    aiModerationTaskFunctions.getAiModerationTaskListByQuery,
  getAiModerationTaskStatsByQuery:
    aiModerationTaskFunctions.getAiModerationTaskStatsByQuery,
  getAiModerationTaskByQuery:
    aiModerationTaskFunctions.getAiModerationTaskByQuery,
  updateAiModerationTaskById:
    aiModerationTaskFunctions.updateAiModerationTaskById,
  updateAiModerationTaskByIdList:
    aiModerationTaskFunctions.updateAiModerationTaskByIdList,
  updateAiModerationTaskByQuery:
    aiModerationTaskFunctions.updateAiModerationTaskByQuery,
  deleteAiModerationTaskById:
    aiModerationTaskFunctions.deleteAiModerationTaskById,
  deleteAiModerationTaskByQuery:
    aiModerationTaskFunctions.deleteAiModerationTaskByQuery,
  // AiCategorizationTask Db Object
  dbGetAicategorizationtask:
    aiCategorizationTaskFunctions.dbGetAicategorizationtask,
  dbCreateAicategorizationtask:
    aiCategorizationTaskFunctions.dbCreateAicategorizationtask,
  dbUpdateAicategorizationtask:
    aiCategorizationTaskFunctions.dbUpdateAicategorizationtask,
  dbDeleteAicategorizationtask:
    aiCategorizationTaskFunctions.dbDeleteAicategorizationtask,
  dbListAicategorizationtasks:
    aiCategorizationTaskFunctions.dbListAicategorizationtasks,
  createAiCategorizationTask:
    aiCategorizationTaskFunctions.createAiCategorizationTask,
  getIdListOfAiCategorizationTaskByField:
    aiCategorizationTaskFunctions.getIdListOfAiCategorizationTaskByField,
  getAiCategorizationTaskById:
    aiCategorizationTaskFunctions.getAiCategorizationTaskById,
  getAiCategorizationTaskAggById:
    aiCategorizationTaskFunctions.getAiCategorizationTaskAggById,
  getAiCategorizationTaskListByQuery:
    aiCategorizationTaskFunctions.getAiCategorizationTaskListByQuery,
  getAiCategorizationTaskStatsByQuery:
    aiCategorizationTaskFunctions.getAiCategorizationTaskStatsByQuery,
  getAiCategorizationTaskByQuery:
    aiCategorizationTaskFunctions.getAiCategorizationTaskByQuery,
  updateAiCategorizationTaskById:
    aiCategorizationTaskFunctions.updateAiCategorizationTaskById,
  updateAiCategorizationTaskByIdList:
    aiCategorizationTaskFunctions.updateAiCategorizationTaskByIdList,
  updateAiCategorizationTaskByQuery:
    aiCategorizationTaskFunctions.updateAiCategorizationTaskByQuery,
  deleteAiCategorizationTaskById:
    aiCategorizationTaskFunctions.deleteAiCategorizationTaskById,
  deleteAiCategorizationTaskByQuery:
    aiCategorizationTaskFunctions.deleteAiCategorizationTaskByQuery,
  // AiTranslationTask Db Object
  dbGetAitranslationtask: aiTranslationTaskFunctions.dbGetAitranslationtask,
  dbCreateAitranslationtask:
    aiTranslationTaskFunctions.dbCreateAitranslationtask,
  dbUpdateAitranslationtask:
    aiTranslationTaskFunctions.dbUpdateAitranslationtask,
  dbDeleteAitranslationtask:
    aiTranslationTaskFunctions.dbDeleteAitranslationtask,
  dbListAitranslationtasks: aiTranslationTaskFunctions.dbListAitranslationtasks,
  createAiTranslationTask: aiTranslationTaskFunctions.createAiTranslationTask,
  getIdListOfAiTranslationTaskByField:
    aiTranslationTaskFunctions.getIdListOfAiTranslationTaskByField,
  getAiTranslationTaskById: aiTranslationTaskFunctions.getAiTranslationTaskById,
  getAiTranslationTaskAggById:
    aiTranslationTaskFunctions.getAiTranslationTaskAggById,
  getAiTranslationTaskListByQuery:
    aiTranslationTaskFunctions.getAiTranslationTaskListByQuery,
  getAiTranslationTaskStatsByQuery:
    aiTranslationTaskFunctions.getAiTranslationTaskStatsByQuery,
  getAiTranslationTaskByQuery:
    aiTranslationTaskFunctions.getAiTranslationTaskByQuery,
  updateAiTranslationTaskById:
    aiTranslationTaskFunctions.updateAiTranslationTaskById,
  updateAiTranslationTaskByIdList:
    aiTranslationTaskFunctions.updateAiTranslationTaskByIdList,
  updateAiTranslationTaskByQuery:
    aiTranslationTaskFunctions.updateAiTranslationTaskByQuery,
  deleteAiTranslationTaskById:
    aiTranslationTaskFunctions.deleteAiTranslationTaskById,
  deleteAiTranslationTaskByQuery:
    aiTranslationTaskFunctions.deleteAiTranslationTaskByQuery,
  // AiModerationFeedback Db Object
  dbGetAimoderationfeedback:
    aiModerationFeedbackFunctions.dbGetAimoderationfeedback,
  dbCreateAimoderationfeedback:
    aiModerationFeedbackFunctions.dbCreateAimoderationfeedback,
  dbUpdateAimoderationfeedback:
    aiModerationFeedbackFunctions.dbUpdateAimoderationfeedback,
  dbDeleteAimoderationfeedback:
    aiModerationFeedbackFunctions.dbDeleteAimoderationfeedback,
  dbListAimoderationfeedback:
    aiModerationFeedbackFunctions.dbListAimoderationfeedback,
  createAiModerationFeedback:
    aiModerationFeedbackFunctions.createAiModerationFeedback,
  getIdListOfAiModerationFeedbackByField:
    aiModerationFeedbackFunctions.getIdListOfAiModerationFeedbackByField,
  getAiModerationFeedbackById:
    aiModerationFeedbackFunctions.getAiModerationFeedbackById,
  getAiModerationFeedbackAggById:
    aiModerationFeedbackFunctions.getAiModerationFeedbackAggById,
  getAiModerationFeedbackListByQuery:
    aiModerationFeedbackFunctions.getAiModerationFeedbackListByQuery,
  getAiModerationFeedbackStatsByQuery:
    aiModerationFeedbackFunctions.getAiModerationFeedbackStatsByQuery,
  getAiModerationFeedbackByQuery:
    aiModerationFeedbackFunctions.getAiModerationFeedbackByQuery,
  updateAiModerationFeedbackById:
    aiModerationFeedbackFunctions.updateAiModerationFeedbackById,
  updateAiModerationFeedbackByIdList:
    aiModerationFeedbackFunctions.updateAiModerationFeedbackByIdList,
  updateAiModerationFeedbackByQuery:
    aiModerationFeedbackFunctions.updateAiModerationFeedbackByQuery,
  deleteAiModerationFeedbackById:
    aiModerationFeedbackFunctions.deleteAiModerationFeedbackById,
  deleteAiModerationFeedbackByQuery:
    aiModerationFeedbackFunctions.deleteAiModerationFeedbackByQuery,
};
