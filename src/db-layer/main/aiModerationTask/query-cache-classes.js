const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class AiModerationTaskQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("aiModerationTask", [], Op.and, Op.eq, input, wClause);
  }
}
class AiModerationTaskQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("aiModerationTask", []);
  }
}

module.exports = {
  AiModerationTaskQueryCache,
  AiModerationTaskQueryCacheInvalidator,
};
