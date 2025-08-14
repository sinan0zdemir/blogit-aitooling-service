module.exports = (headers) => {
  // AiModerationFeedback Db Object Rest Api Router
  const aiModerationFeedbackMcpRouter = [];
  // getAiModerationFeedback controller
  aiModerationFeedbackMcpRouter.push(
    require("./get-aimoderationfeedback")(headers),
  );
  // createAiModerationFeedback controller
  aiModerationFeedbackMcpRouter.push(
    require("./create-aimoderationfeedback")(headers),
  );
  // updateAiModerationFeedback controller
  aiModerationFeedbackMcpRouter.push(
    require("./update-aimoderationfeedback")(headers),
  );
  // deleteAiModerationFeedback controller
  aiModerationFeedbackMcpRouter.push(
    require("./delete-aimoderationfeedback")(headers),
  );
  // listAiModerationFeedback controller
  aiModerationFeedbackMcpRouter.push(
    require("./list-aimoderationfeedback")(headers),
  );
  return aiModerationFeedbackMcpRouter;
};
