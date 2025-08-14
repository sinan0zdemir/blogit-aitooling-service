const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const AiToolingServiceManager = require("../../service-manager/AiToolingServiceManager");

/* Base Class For the Crud Routes Of DbObject AiModerationTask */
class AiModerationTaskManager extends AiToolingServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "aiModerationTask";
    this.modelName = "AiModerationTask";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = AiModerationTaskManager;
