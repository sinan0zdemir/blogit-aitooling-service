const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//A request/task to use AI translation/localization for an article, comment, or similar text object. Tracks input, output, language info, AI provider/model, and feedback/status.
const AiTranslationTask = sequelize.define(
  "aiTranslationTask",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    targetType: {
      // Content type being translated: 0=article, 1=comment, 2=domain.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "article",
    },
    targetId: {
      // ID of object being translated: articleId, commentId, domainId.
      type: DataTypes.UUID,
      allowNull: false,
    },
    sourceLanguage: {
      // Language code of the original content (ISO 639-1, e.g. en, de, fr).
      type: DataTypes.STRING,
      allowNull: true,
    },
    targetLanguage: {
      // Language code for translation output (ISO 639-1, e.g. en, de, fr).
      type: DataTypes.STRING,
      allowNull: false,
    },
    inputText: {
      // Original text to translate.
      type: DataTypes.TEXT,
      allowNull: true,
    },
    aiProvider: {
      // AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "openai",
    },
    aiModel: {
      // Name/id of the model used.
      type: DataTypes.STRING,
      allowNull: true,
    },
    translationStatus: {
      // Status: 0=queued, 1=running, 2=translated, 3=reviewed, 4=approved, 5=rejected, 6=error
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "queued",
    },
    aiRawRequest: {
      // Raw AI API request.
      type: DataTypes.JSONB,
      allowNull: true,
    },
    aiRawResponse: {
      // Raw AI output.
      type: DataTypes.JSONB,
      allowNull: true,
    },
    translatedText: {
      // Resulting translated content.
      type: DataTypes.TEXT,
      allowNull: true,
    },
    isActive: {
      // isActive property will be set to false when deleted
      // so that the document will be archived
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: true,
    },
  },
  {
    indexes: [
      {
        unique: false,
        fields: ["targetType"],
      },
      {
        unique: false,
        fields: ["targetId"],
      },

      {
        unique: true,
        fields: ["targetType", "targetId"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = AiTranslationTask;
