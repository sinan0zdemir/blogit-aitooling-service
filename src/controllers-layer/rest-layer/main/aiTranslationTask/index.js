const express = require("express");

// AiTranslationTask Db Object Rest Api Router
const aiTranslationTaskRouter = express.Router();

// add AiTranslationTask controllers

// getAiTranslationTask controller
aiTranslationTaskRouter.get(
  "/aitranslationtasks/:aiTranslationTaskId",
  require("./get-aitranslationtask"),
);
// createAiTranslationTask controller
aiTranslationTaskRouter.post(
  "/aitranslationtasks",
  require("./create-aitranslationtask"),
);
// updateAiTranslationTask controller
aiTranslationTaskRouter.patch(
  "/aitranslationtasks/:aiTranslationTaskId",
  require("./update-aitranslationtask"),
);
// deleteAiTranslationTask controller
aiTranslationTaskRouter.delete(
  "/aitranslationtasks/:aiTranslationTaskId",
  require("./delete-aitranslationtask"),
);
// listAiTranslationTasks controller
aiTranslationTaskRouter.get(
  "/aitranslationtasks",
  require("./list-aitranslationtasks"),
);

module.exports = aiTranslationTaskRouter;
