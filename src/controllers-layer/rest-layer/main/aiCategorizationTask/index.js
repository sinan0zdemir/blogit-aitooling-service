const express = require("express");

// AiCategorizationTask Db Object Rest Api Router
const aiCategorizationTaskRouter = express.Router();

// add AiCategorizationTask controllers

// getAiCategorizationTask controller
aiCategorizationTaskRouter.get(
  "/aicategorizationtasks/:aiCategorizationTaskId",
  require("./get-aicategorizationtask"),
);
// createAiCategorizationTask controller
aiCategorizationTaskRouter.post(
  "/aicategorizationtasks",
  require("./create-aicategorizationtask"),
);
// updateAiCategorizationTask controller
aiCategorizationTaskRouter.patch(
  "/aicategorizationtasks/:aiCategorizationTaskId",
  require("./update-aicategorizationtask"),
);
// deleteAiCategorizationTask controller
aiCategorizationTaskRouter.delete(
  "/aicategorizationtasks/:aiCategorizationTaskId",
  require("./delete-aicategorizationtask"),
);
// listAiCategorizationTasks controller
aiCategorizationTaskRouter.get(
  "/aicategorizationtasks",
  require("./list-aicategorizationtasks"),
);

module.exports = aiCategorizationTaskRouter;
