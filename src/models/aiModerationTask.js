const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//A moderation request (automated or manual) for an article, comment, domain description, etc. Tracks input, moderation type/check, AI provider/model, status/lifecycle, result, and escalation/human feedback status.
const AiModerationTask = sequelize.define(
  "aiModerationTask",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    targetType: {
      // What type of content is being moderated: 0=article, 1=comment, 2=domain
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "article",
    },
    targetId: {
      // ID of the content to moderate: articleId/commentId/domainId, as per targetType.
      type: DataTypes.UUID,
      allowNull: false,
    },
    moderationType: {
      // Type of moderation check: 0=general, 1=toxicity, 2=spam, 3=policy, 4=copyright, 5=custom. Config-driven.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "general",
    },
    moderationStatus: {
      // Status: 0=queued, 1=running, 2=flagged, 3=reviewed, 4=approved, 5=rejected, 6=escalated, 7=error
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "queued",
    },
    aiProvider: {
      // AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "openai",
    },
    aiModel: {
      // Name/id of the model used (e.g. gpt-4, claude, palm2, etc)
      type: DataTypes.STRING,
      allowNull: true,
    },
    inputText: {
      // Snapshot of text/content that was moderated/reviewed.
      type: DataTypes.TEXT,
      allowNull: true,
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
    moderationResult: {
      // Normalized, structured moderation output (violation: bool, violatedPolicies, scores, suggested actions, etc) as defined by internal schema.
      type: DataTypes.JSONB,
      allowNull: true,
    },
    flaggedForEscalation: {
      // Whether this task was flagged for escalation to human moderator or admin.
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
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

module.exports = AiModerationTask;
