const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class AiModerationFeedbackQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("aiModerationFeedback", [], Op.and, Op.eq, input, wClause);
  }
}
class AiModerationFeedbackQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("aiModerationFeedback", []);
  }
}

module.exports = {
  AiModerationFeedbackQueryCache,
  AiModerationFeedbackQueryCacheInvalidator,
};
