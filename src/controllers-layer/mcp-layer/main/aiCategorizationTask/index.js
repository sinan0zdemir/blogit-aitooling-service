module.exports = (headers) => {
  // AiCategorizationTask Db Object Rest Api Router
  const aiCategorizationTaskMcpRouter = [];
  // getAiCategorizationTask controller
  aiCategorizationTaskMcpRouter.push(
    require("./get-aicategorizationtask")(headers),
  );
  // createAiCategorizationTask controller
  aiCategorizationTaskMcpRouter.push(
    require("./create-aicategorizationtask")(headers),
  );
  // updateAiCategorizationTask controller
  aiCategorizationTaskMcpRouter.push(
    require("./update-aicategorizationtask")(headers),
  );
  // deleteAiCategorizationTask controller
  aiCategorizationTaskMcpRouter.push(
    require("./delete-aicategorizationtask")(headers),
  );
  // listAiCategorizationTasks controller
  aiCategorizationTaskMcpRouter.push(
    require("./list-aicategorizationtasks")(headers),
  );
  return aiCategorizationTaskMcpRouter;
};
