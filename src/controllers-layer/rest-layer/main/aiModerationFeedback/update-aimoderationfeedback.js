const { UpdateAiModerationFeedbackManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class UpdateAiModerationFeedbackRestController extends AiToolingRestController {
  constructor(req, res) {
    super("updateAiModerationFeedback", "updateaimoderationfeedback", req, res);
    this.dataName = "aiModerationFeedback";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateAiModerationFeedbackManager(this._req, "rest");
  }
}

const updateAiModerationFeedback = async (req, res, next) => {
  const updateAiModerationFeedbackRestController =
    new UpdateAiModerationFeedbackRestController(req, res);
  try {
    await updateAiModerationFeedbackRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateAiModerationFeedback;
