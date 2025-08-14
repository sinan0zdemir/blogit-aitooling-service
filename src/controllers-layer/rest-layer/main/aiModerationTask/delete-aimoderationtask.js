const { DeleteAiModerationTaskManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class DeleteAiModerationTaskRestController extends AiToolingRestController {
  constructor(req, res) {
    super("deleteAiModerationTask", "deleteaimoderationtask", req, res);
    this.dataName = "aiModerationTask";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteAiModerationTaskManager(this._req, "rest");
  }
}

const deleteAiModerationTask = async (req, res, next) => {
  const deleteAiModerationTaskRestController =
    new DeleteAiModerationTaskRestController(req, res);
  try {
    await deleteAiModerationTaskRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteAiModerationTask;
