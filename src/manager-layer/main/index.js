module.exports = {
  // main Database Crud Object Routes Manager Layer Classes
  // AiModerationTask Db Object
  GetAiModerationTaskManager: require("./aiModerationTask/get-aimoderationtask"),
  CreateAiModerationTaskManager: require("./aiModerationTask/create-aimoderationtask"),
  UpdateAiModerationTaskManager: require("./aiModerationTask/update-aimoderationtask"),
  DeleteAiModerationTaskManager: require("./aiModerationTask/delete-aimoderationtask"),
  ListAiModerationTasksManager: require("./aiModerationTask/list-aimoderationtasks"),
  // AiCategorizationTask Db Object
  GetAiCategorizationTaskManager: require("./aiCategorizationTask/get-aicategorizationtask"),
  CreateAiCategorizationTaskManager: require("./aiCategorizationTask/create-aicategorizationtask"),
  UpdateAiCategorizationTaskManager: require("./aiCategorizationTask/update-aicategorizationtask"),
  DeleteAiCategorizationTaskManager: require("./aiCategorizationTask/delete-aicategorizationtask"),
  ListAiCategorizationTasksManager: require("./aiCategorizationTask/list-aicategorizationtasks"),
  // AiTranslationTask Db Object
  GetAiTranslationTaskManager: require("./aiTranslationTask/get-aitranslationtask"),
  CreateAiTranslationTaskManager: require("./aiTranslationTask/create-aitranslationtask"),
  UpdateAiTranslationTaskManager: require("./aiTranslationTask/update-aitranslationtask"),
  DeleteAiTranslationTaskManager: require("./aiTranslationTask/delete-aitranslationtask"),
  ListAiTranslationTasksManager: require("./aiTranslationTask/list-aitranslationtasks"),
  // AiModerationFeedback Db Object
  GetAiModerationFeedbackManager: require("./aiModerationFeedback/get-aimoderationfeedback"),
  CreateAiModerationFeedbackManager: require("./aiModerationFeedback/create-aimoderationfeedback"),
  UpdateAiModerationFeedbackManager: require("./aiModerationFeedback/update-aimoderationfeedback"),
  DeleteAiModerationFeedbackManager: require("./aiModerationFeedback/delete-aimoderationfeedback"),
  ListAiModerationFeedbackManager: require("./aiModerationFeedback/list-aimoderationfeedback"),
};
