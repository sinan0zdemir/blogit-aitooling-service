const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const AiToolingServiceManager = require("../../service-manager/AiToolingServiceManager");

/* Base Class For the Crud Routes Of DbObject AiTranslationTask */
class AiTranslationTaskManager extends AiToolingServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "aiTranslationTask";
    this.modelName = "AiTranslationTask";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = AiTranslationTaskManager;
