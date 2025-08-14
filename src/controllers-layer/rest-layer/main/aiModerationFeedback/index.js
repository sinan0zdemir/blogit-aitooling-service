const express = require("express");

// AiModerationFeedback Db Object Rest Api Router
const aiModerationFeedbackRouter = express.Router();

// add AiModerationFeedback controllers

// getAiModerationFeedback controller
aiModerationFeedbackRouter.get(
  "/aimoderationfeedbacks/:aiModerationFeedbackId",
  require("./get-aimoderationfeedback"),
);
// createAiModerationFeedback controller
aiModerationFeedbackRouter.post(
  "/aimoderationfeedbacks",
  require("./create-aimoderationfeedback"),
);
// updateAiModerationFeedback controller
aiModerationFeedbackRouter.patch(
  "/aimoderationfeedbacks/:aiModerationFeedbackId",
  require("./update-aimoderationfeedback"),
);
// deleteAiModerationFeedback controller
aiModerationFeedbackRouter.delete(
  "/aimoderationfeedbacks/:aiModerationFeedbackId",
  require("./delete-aimoderationfeedback"),
);
// listAiModerationFeedback controller
aiModerationFeedbackRouter.get(
  "/aimoderationfeedback",
  require("./list-aimoderationfeedback"),
);

module.exports = aiModerationFeedbackRouter;
