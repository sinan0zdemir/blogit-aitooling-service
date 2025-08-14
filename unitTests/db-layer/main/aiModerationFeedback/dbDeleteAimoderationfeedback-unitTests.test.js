const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteAimoderationfeedbackCommand is exported from main code

describe("DbDeleteAimoderationfeedbackCommand", () => {
  let DbDeleteAimoderationfeedbackCommand, dbDeleteAimoderationfeedback;
  let sandbox,
    AiModerationFeedbackStub,
    getAiModerationFeedbackByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationFeedbackStub = {};

    getAiModerationFeedbackByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.aiModerationFeedbackId || 123 };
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

    ({ DbDeleteAimoderationfeedbackCommand, dbDeleteAimoderationfeedback } =
      proxyquire(
        "../../../../src/db-layer/main/aiModerationFeedback/dbDeleteAimoderationfeedback",
        {
          models: { AiModerationFeedback: AiModerationFeedbackStub },
          "./query-cache-classes": {
            AiModerationFeedbackQueryCacheInvalidator: sandbox.stub(),
          },
          "./utils/getAiModerationFeedbackById":
            getAiModerationFeedbackByIdStub,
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
      const cmd = new DbDeleteAimoderationfeedbackCommand({});
      expect(cmd.commandName).to.equal("dbDeleteAimoderationfeedback");
      expect(cmd.objectName).to.equal("aiModerationFeedback");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-aitooling-service-dbevent-aimoderationfeedback-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteAimoderationfeedbackCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteAimoderationfeedback", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getAiModerationFeedbackByIdStub.resolves(mockInstance);

      const input = {
        aiModerationFeedbackId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteAimoderationfeedback(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
