const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class AiCategorizationTaskQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("aiCategorizationTask", [], Op.and, Op.eq, input, wClause);
  }
}
class AiCategorizationTaskQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("aiCategorizationTask", []);
  }
}

module.exports = {
  AiCategorizationTaskQueryCache,
  AiCategorizationTaskQueryCacheInvalidator,
};
