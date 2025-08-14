const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteAitranslationtaskCommand is exported from main code

describe("DbDeleteAitranslationtaskCommand", () => {
  let DbDeleteAitranslationtaskCommand, dbDeleteAitranslationtask;
  let sandbox,
    AiTranslationTaskStub,
    getAiTranslationTaskByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiTranslationTaskStub = {};

    getAiTranslationTaskByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.aiTranslationTaskId || 123 };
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

    ({ DbDeleteAitranslationtaskCommand, dbDeleteAitranslationtask } =
      proxyquire(
        "../../../../src/db-layer/main/aiTranslationTask/dbDeleteAitranslationtask",
        {
          models: { AiTranslationTask: AiTranslationTaskStub },
          "./query-cache-classes": {
            AiTranslationTaskQueryCacheInvalidator: sandbox.stub(),
          },
          "./utils/getAiTranslationTaskById": getAiTranslationTaskByIdStub,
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
      const cmd = new DbDeleteAitranslationtaskCommand({});
      expect(cmd.commandName).to.equal("dbDeleteAitranslationtask");
      expect(cmd.objectName).to.equal("aiTranslationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-aitooling-service-dbevent-aitranslationtask-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteAitranslationtaskCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteAitranslationtask", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getAiTranslationTaskByIdStub.resolves(mockInstance);

      const input = {
        aiTranslationTaskId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteAitranslationtask(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
