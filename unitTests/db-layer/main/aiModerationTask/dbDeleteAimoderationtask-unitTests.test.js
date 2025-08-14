const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteAimoderationtaskCommand is exported from main code

describe("DbDeleteAimoderationtaskCommand", () => {
  let DbDeleteAimoderationtaskCommand, dbDeleteAimoderationtask;
  let sandbox,
    AiModerationTaskStub,
    getAiModerationTaskByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationTaskStub = {};

    getAiModerationTaskByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.aiModerationTaskId || 123 };
        this.dbInstance = null;
      }

      loadHookFunctions() {}
      initOwnership() {}
      async execute() {
        await this.createQueryCacheInvalidator?.();
        await this.createDbInstance?.();
        await this.indexDataToElastic?.();
        return this.dbData;
      }
    };

    ({ DbDeleteAimoderationtaskCommand, dbDeleteAimoderationtask } = proxyquire(
      "../../../../src/db-layer/main/aiModerationTask/dbDeleteAimoderationtask",
      {
        models: { AiModerationTask: AiModerationTaskStub },
        "./query-cache-classes": {
          AiModerationTaskQueryCacheInvalidator: sandbox.stub(),
        },
        "./utils/getAiModerationTaskById": getAiModerationTaskByIdStub,
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        dbCommand: {
          DBSoftDeleteSequelizeCommand: BaseCommandStub,
        },
        common: {
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
          HttpServerError: class extends Error {
            constructor(msg, details) {
              super(msg);
              this.details = details;
            }
          },
        },
      },
    ));
  });

  afterEach(() => sandbox.restore());

  describe("constructor", () => {
    it("should set command metadata correctly", () => {
      const cmd = new DbDeleteAimoderationtaskCommand({});
      expect(cmd.commandName).to.equal("dbDeleteAimoderationtask");
      expect(cmd.objectName).to.equal("aiModerationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-aitooling-service-dbevent-aimoderationtask-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteAimoderationtaskCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteAimoderationtask", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getAiModerationTaskByIdStub.resolves(mockInstance);

      const input = {
        aiModerationTaskId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteAimoderationtask(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
