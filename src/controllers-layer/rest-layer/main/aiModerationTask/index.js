const express = require("express");

// AiModerationTask Db Object Rest Api Router
const aiModerationTaskRouter = express.Router();

// add AiModerationTask controllers

// getAiModerationTask controller
aiModerationTaskRouter.get(
  "/aimoderationtasks/:aiModerationTaskId",
  require("./get-aimoderationtask"),
);
// createAiModerationTask controller
aiModerationTaskRouter.post(
  "/aimoderationtasks",
  require("./create-aimoderationtask"),
);
// updateAiModerationTask controller
aiModerationTaskRouter.patch(
  "/aimoderationtasks/:aiModerationTaskId",
  require("./update-aimoderationtask"),
);
// deleteAiModerationTask controller
aiModerationTaskRouter.delete(
  "/aimoderationtasks/:aiModerationTaskId",
  require("./delete-aimoderationtask"),
);
// listAiModerationTasks controller
aiModerationTaskRouter.get(
  "/aimoderationtasks",
  require("./list-aimoderationtasks"),
);

module.exports = aiModerationTaskRouter;
