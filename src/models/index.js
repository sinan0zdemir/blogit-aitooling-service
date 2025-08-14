const { DataTypes } = require("sequelize");
const { getEnumValue } = require("serviceCommon");
const { ElasticIndexer } = require("serviceCommon");
const updateElasticIndexMappings = require("./elastic-index");
const { hexaLogger } = require("common");

const AiModerationTask = require("./aiModerationTask");
const AiCategorizationTask = require("./aiCategorizationTask");
const AiTranslationTask = require("./aiTranslationTask");
const AiModerationFeedback = require("./aiModerationFeedback");

AiModerationTask.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const targetTypeOptions = ["article", "comment", "domain"];
  const dataTypetargetTypeAiModerationTask = typeof data.targetType;
  const enumIndextargetTypeAiModerationTask =
    dataTypetargetTypeAiModerationTask === "string"
      ? targetTypeOptions.indexOf(data.targetType)
      : data.targetType;
  data.targetType_idx = enumIndextargetTypeAiModerationTask;
  data.targetType =
    enumIndextargetTypeAiModerationTask > -1
      ? targetTypeOptions[enumIndextargetTypeAiModerationTask]
      : undefined;
  // set enum Index and enum value
  const moderationTypeOptions = [
    "general",
    "toxicity",
    "spam",
    "policy",
    "copyright",
    "custom",
  ];
  const dataTypemoderationTypeAiModerationTask = typeof data.moderationType;
  const enumIndexmoderationTypeAiModerationTask =
    dataTypemoderationTypeAiModerationTask === "string"
      ? moderationTypeOptions.indexOf(data.moderationType)
      : data.moderationType;
  data.moderationType_idx = enumIndexmoderationTypeAiModerationTask;
  data.moderationType =
    enumIndexmoderationTypeAiModerationTask > -1
      ? moderationTypeOptions[enumIndexmoderationTypeAiModerationTask]
      : undefined;
  // set enum Index and enum value
  const moderationStatusOptions = [
    "queued",
    "running",
    "flagged",
    "reviewed",
    "approved",
    "rejected",
    "escalated",
    "error",
  ];
  const dataTypemoderationStatusAiModerationTask = typeof data.moderationStatus;
  const enumIndexmoderationStatusAiModerationTask =
    dataTypemoderationStatusAiModerationTask === "string"
      ? moderationStatusOptions.indexOf(data.moderationStatus)
      : data.moderationStatus;
  data.moderationStatus_idx = enumIndexmoderationStatusAiModerationTask;
  data.moderationStatus =
    enumIndexmoderationStatusAiModerationTask > -1
      ? moderationStatusOptions[enumIndexmoderationStatusAiModerationTask]
      : undefined;
  // set enum Index and enum value
  const aiProviderOptions = [
    "openai",
    "anthropic",
    "google",
    "manual",
    "other",
  ];
  const dataTypeaiProviderAiModerationTask = typeof data.aiProvider;
  const enumIndexaiProviderAiModerationTask =
    dataTypeaiProviderAiModerationTask === "string"
      ? aiProviderOptions.indexOf(data.aiProvider)
      : data.aiProvider;
  data.aiProvider_idx = enumIndexaiProviderAiModerationTask;
  data.aiProvider =
    enumIndexaiProviderAiModerationTask > -1
      ? aiProviderOptions[enumIndexaiProviderAiModerationTask]
      : undefined;

  return data;
};

AiCategorizationTask.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const targetTypeOptions = ["article", "domain"];
  const dataTypetargetTypeAiCategorizationTask = typeof data.targetType;
  const enumIndextargetTypeAiCategorizationTask =
    dataTypetargetTypeAiCategorizationTask === "string"
      ? targetTypeOptions.indexOf(data.targetType)
      : data.targetType;
  data.targetType_idx = enumIndextargetTypeAiCategorizationTask;
  data.targetType =
    enumIndextargetTypeAiCategorizationTask > -1
      ? targetTypeOptions[enumIndextargetTypeAiCategorizationTask]
      : undefined;
  // set enum Index and enum value
  const aiProviderOptions = [
    "openai",
    "anthropic",
    "google",
    "manual",
    "other",
  ];
  const dataTypeaiProviderAiCategorizationTask = typeof data.aiProvider;
  const enumIndexaiProviderAiCategorizationTask =
    dataTypeaiProviderAiCategorizationTask === "string"
      ? aiProviderOptions.indexOf(data.aiProvider)
      : data.aiProvider;
  data.aiProvider_idx = enumIndexaiProviderAiCategorizationTask;
  data.aiProvider =
    enumIndexaiProviderAiCategorizationTask > -1
      ? aiProviderOptions[enumIndexaiProviderAiCategorizationTask]
      : undefined;
  // set enum Index and enum value
  const categorizationStatusOptions = [
    "queued",
    "running",
    "suggested",
    "reviewed",
    "approved",
    "rejected",
    "error",
  ];
  const dataTypecategorizationStatusAiCategorizationTask =
    typeof data.categorizationStatus;
  const enumIndexcategorizationStatusAiCategorizationTask =
    dataTypecategorizationStatusAiCategorizationTask === "string"
      ? categorizationStatusOptions.indexOf(data.categorizationStatus)
      : data.categorizationStatus;
  data.categorizationStatus_idx =
    enumIndexcategorizationStatusAiCategorizationTask;
  data.categorizationStatus =
    enumIndexcategorizationStatusAiCategorizationTask > -1
      ? categorizationStatusOptions[
          enumIndexcategorizationStatusAiCategorizationTask
        ]
      : undefined;

  return data;
};

AiTranslationTask.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const targetTypeOptions = ["article", "comment", "domain"];
  const dataTypetargetTypeAiTranslationTask = typeof data.targetType;
  const enumIndextargetTypeAiTranslationTask =
    dataTypetargetTypeAiTranslationTask === "string"
      ? targetTypeOptions.indexOf(data.targetType)
      : data.targetType;
  data.targetType_idx = enumIndextargetTypeAiTranslationTask;
  data.targetType =
    enumIndextargetTypeAiTranslationTask > -1
      ? targetTypeOptions[enumIndextargetTypeAiTranslationTask]
      : undefined;
  // set enum Index and enum value
  const aiProviderOptions = [
    "openai",
    "anthropic",
    "google",
    "manual",
    "other",
  ];
  const dataTypeaiProviderAiTranslationTask = typeof data.aiProvider;
  const enumIndexaiProviderAiTranslationTask =
    dataTypeaiProviderAiTranslationTask === "string"
      ? aiProviderOptions.indexOf(data.aiProvider)
      : data.aiProvider;
  data.aiProvider_idx = enumIndexaiProviderAiTranslationTask;
  data.aiProvider =
    enumIndexaiProviderAiTranslationTask > -1
      ? aiProviderOptions[enumIndexaiProviderAiTranslationTask]
      : undefined;
  // set enum Index and enum value
  const translationStatusOptions = [
    "queued",
    "running",
    "translated",
    "reviewed",
    "approved",
    "rejected",
    "error",
  ];
  const dataTypetranslationStatusAiTranslationTask =
    typeof data.translationStatus;
  const enumIndextranslationStatusAiTranslationTask =
    dataTypetranslationStatusAiTranslationTask === "string"
      ? translationStatusOptions.indexOf(data.translationStatus)
      : data.translationStatus;
  data.translationStatus_idx = enumIndextranslationStatusAiTranslationTask;
  data.translationStatus =
    enumIndextranslationStatusAiTranslationTask > -1
      ? translationStatusOptions[enumIndextranslationStatusAiTranslationTask]
      : undefined;

  return data;
};

AiModerationFeedback.prototype.getData = function () {
  const data = this.dataValues;

  data.moderationTask = this.moderationTask
    ? this.moderationTask.getData()
    : undefined;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const feedbackTypeOptions = [
    "approve",
    "reject",
    "escalate",
    "comment",
    "override",
    "other",
  ];
  const dataTypefeedbackTypeAiModerationFeedback = typeof data.feedbackType;
  const enumIndexfeedbackTypeAiModerationFeedback =
    dataTypefeedbackTypeAiModerationFeedback === "string"
      ? feedbackTypeOptions.indexOf(data.feedbackType)
      : data.feedbackType;
  data.feedbackType_idx = enumIndexfeedbackTypeAiModerationFeedback;
  data.feedbackType =
    enumIndexfeedbackTypeAiModerationFeedback > -1
      ? feedbackTypeOptions[enumIndexfeedbackTypeAiModerationFeedback]
      : undefined;

  return data;
};

AiModerationFeedback.belongsTo(AiModerationTask, {
  as: "moderationTask",
  foreignKey: "moderationTaskId",
  targetKey: "id",
  constraints: false,
});

module.exports = {
  AiModerationTask,
  AiCategorizationTask,
  AiTranslationTask,
  AiModerationFeedback,
  updateElasticIndexMappings,
};
