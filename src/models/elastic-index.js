const { ElasticIndexer } = require("serviceCommon");
const { hexaLogger } = require("common");

const aiModerationTaskMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  targetType: { type: "keyword", index: true },
  targetType_: { type: "keyword" },
  targetId: { type: "keyword", index: true },
  moderationType: { type: "keyword", index: true },
  moderationType_: { type: "keyword" },
  moderationStatus: { type: "keyword", index: true },
  moderationStatus_: { type: "keyword" },
  aiProvider: { type: "keyword", index: true },
  aiProvider_: { type: "keyword" },
  aiModel: { type: "keyword", index: true },
  inputText: { type: "text", index: false },
  aiRawRequest: { type: "object", enabled: false },
  aiRawResponse: { type: "object", enabled: false },
  moderationResult: { type: "object", enabled: false },
  flaggedForEscalation: { type: "boolean", null_value: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const aiCategorizationTaskMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  targetType: { type: "keyword", index: true },
  targetType_: { type: "keyword" },
  targetId: { type: "keyword", index: true },
  inputText: { type: "text", index: false },
  aiProvider: { type: "keyword", index: true },
  aiProvider_: { type: "keyword" },
  aiModel: { type: "keyword", index: true },
  categorizationStatus: { type: "keyword", index: true },
  categorizationStatus_: { type: "keyword" },
  aiRawRequest: { type: "object", enabled: false },
  aiRawResponse: { type: "object", enabled: false },
  categoryResult: { type: "object", enabled: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const aiTranslationTaskMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  targetType: { type: "keyword", index: true },
  targetType_: { type: "keyword" },
  targetId: { type: "keyword", index: true },
  sourceLanguage: { type: "keyword", index: true },
  targetLanguage: { type: "keyword", index: true },
  inputText: { type: "text", index: false },
  aiProvider: { type: "keyword", index: true },
  aiProvider_: { type: "keyword" },
  aiModel: { type: "keyword", index: true },
  translationStatus: { type: "keyword", index: true },
  translationStatus_: { type: "keyword" },
  aiRawRequest: { type: "object", enabled: false },
  aiRawResponse: { type: "object", enabled: false },
  translatedText: { type: "text", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const aiModerationFeedbackMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  moderationTaskId: { type: "keyword", index: true },
  userId: { type: "keyword", index: true },
  feedbackType: { type: "keyword", index: true },
  feedbackType_: { type: "keyword" },
  feedbackText: { type: "text", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};

const updateElasticIndexMappings = async () => {
  try {
    ElasticIndexer.addMapping("aiModerationTask", aiModerationTaskMapping);
    await new ElasticIndexer("aiModerationTask").updateMapping(
      aiModerationTaskMapping,
    );
    ElasticIndexer.addMapping(
      "aiCategorizationTask",
      aiCategorizationTaskMapping,
    );
    await new ElasticIndexer("aiCategorizationTask").updateMapping(
      aiCategorizationTaskMapping,
    );
    ElasticIndexer.addMapping("aiTranslationTask", aiTranslationTaskMapping);
    await new ElasticIndexer("aiTranslationTask").updateMapping(
      aiTranslationTaskMapping,
    );
    ElasticIndexer.addMapping(
      "aiModerationFeedback",
      aiModerationFeedbackMapping,
    );
    await new ElasticIndexer("aiModerationFeedback").updateMapping(
      aiModerationFeedbackMapping,
    );
  } catch (err) {
    hexaLogger.insertError(
      "UpdateElasticIndexMappingsError",
      { function: "updateElasticIndexMappings" },
      "elastic-index.js->updateElasticIndexMappings",
      err,
    );
  }
};

module.exports = updateElasticIndexMappings;
