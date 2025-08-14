module.exports = (headers) => {
  // AiTranslationTask Db Object Rest Api Router
  const aiTranslationTaskMcpRouter = [];
  // getAiTranslationTask controller
  aiTranslationTaskMcpRouter.push(require("./get-aitranslationtask")(headers));
  // createAiTranslationTask controller
  aiTranslationTaskMcpRouter.push(
    require("./create-aitranslationtask")(headers),
  );
  // updateAiTranslationTask controller
  aiTranslationTaskMcpRouter.push(
    require("./update-aitranslationtask")(headers),
  );
  // deleteAiTranslationTask controller
  aiTranslationTaskMcpRouter.push(
    require("./delete-aitranslationtask")(headers),
  );
  // listAiTranslationTasks controller
  aiTranslationTaskMcpRouter.push(
    require("./list-aitranslationtasks")(headers),
  );
  return aiTranslationTaskMcpRouter;
};
