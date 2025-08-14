const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Manual (human) feedback, override, or escalation metadata appended to a moderation task—tracks action, description, and links to user who provided feedback, content, and moderation task.
const AiModerationFeedback = sequelize.define(
  "aiModerationFeedback",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    moderationTaskId: {
      // Linked moderation task id.
      type: DataTypes.UUID,
      allowNull: false,
    },
    userId: {
      // ID of user (moderator/admin/member) who provided feedback.
      type: DataTypes.UUID,
      allowNull: false,
    },
    feedbackType: {
      // Kind of feedback: 0=approve, 1=reject, 2=escalate, 3=comment, 4=override, 5=other.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "approve",
    },
    feedbackText: {
      // Any structured comments, rationale, moderation summary, or explanations.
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
        fields: ["moderationTaskId"],
      },
      {
        unique: false,
        fields: ["userId"],
      },

      {
        unique: true,
        fields: ["moderationTaskId", "userId"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = AiModerationFeedback;
