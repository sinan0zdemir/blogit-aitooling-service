const { GetAiModerationFeedbackManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class GetAiModerationFeedbackRestController extends AiToolingRestController {
  constructor(req, res) {
    super("getAiModerationFeedback", "getaimoderationfeedback", req, res);
    this.dataName = "aiModerationFeedback";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetAiModerationFeedbackManager(this._req, "rest");
  }
}

const getAiModerationFeedback = async (req, res, next) => {
  const getAiModerationFeedbackRestController =
    new GetAiModerationFeedbackRestController(req, res);
  try {
    await getAiModerationFeedbackRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getAiModerationFeedback;
