module.exports = {
  AiToolingServiceManager: require("./service-manager/AiToolingServiceManager"),
  // main Database Crud Object Routes Manager Layer Classes
  // AiModerationTask Db Object
  GetAiModerationTaskManager: require("./main/aiModerationTask/get-aimoderationtask"),
  CreateAiModerationTaskManager: require("./main/aiModerationTask/create-aimoderationtask"),
  UpdateAiModerationTaskManager: require("./main/aiModerationTask/update-aimoderationtask"),
  DeleteAiModerationTaskManager: require("./main/aiModerationTask/delete-aimoderationtask"),
  ListAiModerationTasksManager: require("./main/aiModerationTask/list-aimoderationtasks"),
  // AiCategorizationTask Db Object
  GetAiCategorizationTaskManager: require("./main/aiCategorizationTask/get-aicategorizationtask"),
  CreateAiCategorizationTaskManager: require("./main/aiCategorizationTask/create-aicategorizationtask"),
  UpdateAiCategorizationTaskManager: require("./main/aiCategorizationTask/update-aicategorizationtask"),
  DeleteAiCategorizationTaskManager: require("./main/aiCategorizationTask/delete-aicategorizationtask"),
  ListAiCategorizationTasksManager: require("./main/aiCategorizationTask/list-aicategorizationtasks"),
  // AiTranslationTask Db Object
  GetAiTranslationTaskManager: require("./main/aiTranslationTask/get-aitranslationtask"),
  CreateAiTranslationTaskManager: require("./main/aiTranslationTask/create-aitranslationtask"),
  UpdateAiTranslationTaskManager: require("./main/aiTranslationTask/update-aitranslationtask"),
  DeleteAiTranslationTaskManager: require("./main/aiTranslationTask/delete-aitranslationtask"),
  ListAiTranslationTasksManager: require("./main/aiTranslationTask/list-aitranslationtasks"),
  // AiModerationFeedback Db Object
  GetAiModerationFeedbackManager: require("./main/aiModerationFeedback/get-aimoderationfeedback"),
  CreateAiModerationFeedbackManager: require("./main/aiModerationFeedback/create-aimoderationfeedback"),
  UpdateAiModerationFeedbackManager: require("./main/aiModerationFeedback/update-aimoderationfeedback"),
  DeleteAiModerationFeedbackManager: require("./main/aiModerationFeedback/delete-aimoderationfeedback"),
  ListAiModerationFeedbackManager: require("./main/aiModerationFeedback/list-aimoderationfeedback"),
};
