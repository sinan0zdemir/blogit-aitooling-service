const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const AiToolingServiceManager = require("../../service-manager/AiToolingServiceManager");

/* Base Class For the Crud Routes Of DbObject AiCategorizationTask */
class AiCategorizationTaskManager extends AiToolingServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "aiCategorizationTask";
    this.modelName = "AiCategorizationTask";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = AiCategorizationTaskManager;
