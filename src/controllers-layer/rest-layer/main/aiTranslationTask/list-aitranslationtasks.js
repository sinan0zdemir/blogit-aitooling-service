const { ListAiTranslationTasksManager } = require("managers");

const AiToolingRestController = require("../../AiToolingServiceRestController");

class ListAiTranslationTasksRestController extends AiToolingRestController {
  constructor(req, res) {
    super("listAiTranslationTasks", "listaitranslationtasks", req, res);
    this.dataName = "aiTranslationTasks";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListAiTranslationTasksManager(this._req, "rest");
  }
}

const listAiTranslationTasks = async (req, res, next) => {
  const listAiTranslationTasksRestController =
    new ListAiTranslationTasksRestController(req, res);
  try {
    await listAiTranslationTasksRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listAiTranslationTasks;
