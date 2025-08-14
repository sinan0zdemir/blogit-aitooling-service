const { ListAiModerationFeedbackManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class ListAiModerationFeedbackRestController extends AiToolingRestController {
  constructor(req, res) {
    super("listAiModerationFeedback", "listaimoderationfeedback", req, res);
    this.dataName = "aiModerationFeedbacks";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListAiModerationFeedbackManager(this._req, "rest");
  }
}

const listAiModerationFeedback = async (req, res, next) => {
  const listAiModerationFeedbackRestController =
    new ListAiModerationFeedbackRestController(req, res);
  try {
    await listAiModerationFeedbackRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listAiModerationFeedback;
