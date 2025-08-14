const { DeleteAiModerationFeedbackManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class DeleteAiModerationFeedbackRestController extends AiToolingRestController {
  constructor(req, res) {
    super("deleteAiModerationFeedback", "deleteaimoderationfeedback", req, res);
    this.dataName = "aiModerationFeedback";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteAiModerationFeedbackManager(this._req, "rest");
  }
}

const deleteAiModerationFeedback = async (req, res, next) => {
  const deleteAiModerationFeedbackRestController =
    new DeleteAiModerationFeedbackRestController(req, res);
  try {
    await deleteAiModerationFeedbackRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteAiModerationFeedback;
