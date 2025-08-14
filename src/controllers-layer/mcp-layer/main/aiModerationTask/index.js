module.exports = (headers) => {
  // AiModerationTask Db Object Rest Api Router
  const aiModerationTaskMcpRouter = [];
  // getAiModerationTask controller
  aiModerationTaskMcpRouter.push(require("./get-aimoderationtask")(headers));
  // createAiModerationTask controller
  aiModerationTaskMcpRouter.push(require("./create-aimoderationtask")(headers));
  // updateAiModerationTask controller
  aiModerationTaskMcpRouter.push(require("./update-aimoderationtask")(headers));
  // deleteAiModerationTask controller
  aiModerationTaskMcpRouter.push(require("./delete-aimoderationtask")(headers));
  // listAiModerationTasks controller
  aiModerationTaskMcpRouter.push(require("./list-aimoderationtasks")(headers));
  return aiModerationTaskMcpRouter;
};
