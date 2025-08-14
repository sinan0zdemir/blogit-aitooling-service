const utils = require("./utils");

module.exports = {
  dbGetAimoderationfeedback: require("./dbGetAimoderationfeedback"),
  dbCreateAimoderationfeedback: require("./dbCreateAimoderationfeedback"),
  dbUpdateAimoderationfeedback: require("./dbUpdateAimoderationfeedback"),
  dbDeleteAimoderationfeedback: require("./dbDeleteAimoderationfeedback"),
  dbListAimoderationfeedback: require("./dbListAimoderationfeedback"),
  createAiModerationFeedback: utils.createAiModerationFeedback,
  getIdListOfAiModerationFeedbackByField:
    utils.getIdListOfAiModerationFeedbackByField,
  getAiModerationFeedbackById: utils.getAiModerationFeedbackById,
  getAiModerationFeedbackAggById: utils.getAiModerationFeedbackAggById,
  getAiModerationFeedbackListByQuery: utils.getAiModerationFeedbackListByQuery,
  getAiModerationFeedbackStatsByQuery:
    utils.getAiModerationFeedbackStatsByQuery,
  getAiModerationFeedbackByQuery: utils.getAiModerationFeedbackByQuery,
  updateAiModerationFeedbackById: utils.updateAiModerationFeedbackById,
  updateAiModerationFeedbackByIdList: utils.updateAiModerationFeedbackByIdList,
  updateAiModerationFeedbackByQuery: utils.updateAiModerationFeedbackByQuery,
  deleteAiModerationFeedbackById: utils.deleteAiModerationFeedbackById,
  deleteAiModerationFeedbackByQuery: utils.deleteAiModerationFeedbackByQuery,
};
