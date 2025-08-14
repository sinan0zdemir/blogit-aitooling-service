module.exports = (headers) => {
  // main Database Crud Object Mcp Api Routers
  return {
    aiModerationTaskMcpRouter: require("./aiModerationTask")(headers),
    aiCategorizationTaskMcpRouter: require("./aiCategorizationTask")(headers),
    aiTranslationTaskMcpRouter: require("./aiTranslationTask")(headers),
    aiModerationFeedbackMcpRouter: require("./aiModerationFeedback")(headers),
  };
};
