const { CreateAiModerationFeedbackManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class CreateAiModerationFeedbackRestController extends AiToolingRestController {
  constructor(req, res) {
    super("createAiModerationFeedback", "createaimoderationfeedback", req, res);
    this.dataName = "aiModerationFeedback";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateAiModerationFeedbackManager(this._req, "rest");
  }
}

const createAiModerationFeedback = async (req, res, next) => {
  const createAiModerationFeedbackRestController =
    new CreateAiModerationFeedbackRestController(req, res);
  try {
    await createAiModerationFeedbackRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createAiModerationFeedback;
