const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbUpdateAitranslationtaskCommand is exported from main code

describe("DbUpdateAitranslationtaskCommand", () => {
  let DbUpdateAitranslationtaskCommand, dbUpdateAitranslationtask;
  let sandbox,
    getAiTranslationTaskByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    getAiTranslationTaskByIdStub = sandbox
      .stub()
      .resolves({ id: 99, name: "Updated aiTranslationTask" });

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dbData = { id: input.id || 99 };
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
      async execute() {
        await this.createQueryCacheInvalidator?.();
        await this.createDbInstance?.();
        await this.indexDataToElastic?.();
        return this.dbData;
      }
    };

    ({ DbUpdateAitranslationtaskCommand, dbUpdateAitranslationtask } =
      proxyquire(
        "../../../../src/db-layer/main/aiTranslationTask/dbUpdateAitranslationtask",
        {
          "./utils/getAiTranslationTaskById": getAiTranslationTaskByIdStub,
          "./query-cache-classes": {
            AiTranslationTaskQueryCacheInvalidator: sandbox.stub(),
          },
          serviceCommon: { ElasticIndexer: ElasticIndexerStub },
          dbCommand: {
            DBUpdateSequelizeCommand: BaseCommandStub,
          },
          common: {
            NotFoundError: class NotFoundError extends Error {
              constructor(msg) {
                super(msg);
                this.name = "NotFoundError";
              }
            },
          },
          models: {
            User: {},
          },
        },
      ));
  });

  afterEach(() => sandbox.restore());

  describe("constructor", () => {
    it("should set command metadata correctly", () => {
      const cmd = new DbUpdateAitranslationtaskCommand({
        AiTranslationTaskId: 1,
      });
      expect(cmd.commandName).to.equal("dbUpdateAitranslationtask");
      expect(cmd.objectName).to.equal("aiTranslationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.isBulk).to.be.false;
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with dbData.id", async () => {
      const cmd = new DbUpdateAitranslationtaskCommand({
        session: "s",
        requestId: "r",
      });

      cmd.dbData = { id: 101 };
      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getAiTranslationTaskByIdStub, 101);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().indexData, {
        id: 99,
        name: "Updated aiTranslationTask",
      });
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbUpdateAitranslationtaskCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });
    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbUpdateAitranslationtaskCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbUpdateAitranslationtask", () => {
    it("should execute update successfully", async () => {
      const result = await dbUpdateAitranslationtask({
        aiTranslationTaskId: 99,
        session: "abc",
        requestId: "xyz",
      });

      expect(result).to.deep.equal({ id: 99 });
    });
  });
});
