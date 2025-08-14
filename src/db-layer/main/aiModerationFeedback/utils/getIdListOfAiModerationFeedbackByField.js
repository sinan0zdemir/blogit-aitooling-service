const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { AiModerationFeedback } = require("models");
const { Op } = require("sequelize");

const getIdListOfAiModerationFeedbackByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const aiModerationFeedbackProperties = [
      "id",
      "moderationTaskId",
      "userId",
      "feedbackType",
      "feedbackText",
    ];

    isValidField = aiModerationFeedbackProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof AiModerationFeedback[fieldName];

    if (typeof fieldValue !== expectedType) {
      throw new BadRequestError(
        `Invalid field value type for ${fieldName}. Expected ${expectedType}.`,
      );
    }

    const options = {
      where: isArray
        ? { [fieldName]: { [Op.contains]: [fieldValue] }, isActive: true }
        : { [fieldName]: fieldValue, isActive: true },
      attributes: ["id"],
    };

    let aiModerationFeedbackIdList =
      await AiModerationFeedback.findAll(options);

    if (
      !aiModerationFeedbackIdList ||
      aiModerationFeedbackIdList.length === 0
    ) {
      throw new NotFoundError(
        `AiModerationFeedback with the specified criteria not found`,
      );
    }

    aiModerationFeedbackIdList = aiModerationFeedbackIdList.map(
      (item) => item.id,
    );
    return aiModerationFeedbackIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingAiModerationFeedbackIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfAiModerationFeedbackByField;
