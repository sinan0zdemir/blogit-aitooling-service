const utils = require("./utils");

module.exports = {
  dbGetAimoderationtask: require("./dbGetAimoderationtask"),
  dbCreateAimoderationtask: require("./dbCreateAimoderationtask"),
  dbUpdateAimoderationtask: require("./dbUpdateAimoderationtask"),
  dbDeleteAimoderationtask: require("./dbDeleteAimoderationtask"),
  dbListAimoderationtasks: require("./dbListAimoderationtasks"),
  createAiModerationTask: utils.createAiModerationTask,
  getIdListOfAiModerationTaskByField: utils.getIdListOfAiModerationTaskByField,
  getAiModerationTaskById: utils.getAiModerationTaskById,
  getAiModerationTaskAggById: utils.getAiModerationTaskAggById,
  getAiModerationTaskListByQuery: utils.getAiModerationTaskListByQuery,
  getAiModerationTaskStatsByQuery: utils.getAiModerationTaskStatsByQuery,
  getAiModerationTaskByQuery: utils.getAiModerationTaskByQuery,
  updateAiModerationTaskById: utils.updateAiModerationTaskById,
  updateAiModerationTaskByIdList: utils.updateAiModerationTaskByIdList,
  updateAiModerationTaskByQuery: utils.updateAiModerationTaskByQuery,
  deleteAiModerationTaskById: utils.deleteAiModerationTaskById,
  deleteAiModerationTaskByQuery: utils.deleteAiModerationTaskByQuery,
};
