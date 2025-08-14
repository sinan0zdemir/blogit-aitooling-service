const { UpdateAiModerationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class UpdateAiModerationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("updateAiModerationTask", "updateaimoderationtask", req, res);
    this.dataName = "aiModerationTask";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateAiModerationTaskManager(this._req, "rest");
  }
}

const updateAiModerationTask = async (req, res, next) => {
  const updateAiModerationTaskRestController =
    new UpdateAiModerationTaskRestController(req, res);
  try {
    await updateAiModerationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateAiModerationTask;
