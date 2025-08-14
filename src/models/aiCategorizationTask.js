const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//A request/task to auto-classify an article, domain, or similar object for tag/category/domain assignment. Tracks input, AI provider/model, result, and human feedback/status.
const AiCategorizationTask = sequelize.define(
  "aiCategorizationTask",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    targetType: {
      // What type of object is being categorized: 0=article, 1=domain
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "article",
    },
    targetId: {
      // ID of object (articleId/domainId) being categorized.
      type: DataTypes.UUID,
      allowNull: false,
    },
    inputText: {
      // Snapshot of the text/content used for categorization.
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
      // Name/id of the model used (e.g. gpt-4, claude, etc)
      type: DataTypes.STRING,
      allowNull: true,
    },
    categorizationStatus: {
      // Status: 0=queued, 1=running, 2=suggested, 3=reviewed, 4=approved, 5=rejected, 6=error
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "queued",
    },
    aiRawRequest: {
      // Raw input/payload sent to AI provider (JSON).
      type: DataTypes.JSONB,
      allowNull: true,
    },
    aiRawResponse: {
      // Raw full result from AI provider (JSON).
      type: DataTypes.JSONB,
      allowNull: true,
    },
    categoryResult: {
      // Normalized, structured category suggestion output (suggested categories/domains/tags, confidence, rationale, etc).
      type: DataTypes.JSONB,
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

module.exports = AiCategorizationTask;
