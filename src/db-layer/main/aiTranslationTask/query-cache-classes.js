const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class AiTranslationTaskQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("aiTranslationTask", [], Op.and, Op.eq, input, wClause);
  }
}
class AiTranslationTaskQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("aiTranslationTask", []);
  }
}

module.exports = {
  AiTranslationTaskQueryCache,
  AiTranslationTaskQueryCacheInvalidator,
};
