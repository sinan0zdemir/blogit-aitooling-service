const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbUpdateAicategorizationtaskCommand is exported from main code

describe("DbUpdateAicategorizationtaskCommand", () => {
  let DbUpdateAicategorizationtaskCommand, dbUpdateAicategorizationtask;
  let sandbox,
    getAiCategorizationTaskByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    getAiCategorizationTaskByIdStub = sandbox
      .stub()
      .resolves({ id: 99, name: "Updated aiCategorizationTask" });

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

    ({ DbUpdateAicategorizationtaskCommand, dbUpdateAicategorizationtask } =
      proxyquire(
        "../../../../src/db-layer/main/aiCategorizationTask/dbUpdateAicategorizationtask",
        {
          "./utils/getAiCategorizationTaskById":
            getAiCategorizationTaskByIdStub,
          "./query-cache-classes": {
            AiCategorizationTaskQueryCacheInvalidator: sandbox.stub(),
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
      const cmd = new DbUpdateAicategorizationtaskCommand({
        AiCategorizationTaskId: 1,
      });
      expect(cmd.commandName).to.equal("dbUpdateAicategorizationtask");
      expect(cmd.objectName).to.equal("aiCategorizationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.isBulk).to.be.false;
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with dbData.id", async () => {
      const cmd = new DbUpdateAicategorizationtaskCommand({
        session: "s",
        requestId: "r",
      });

      cmd.dbData = { id: 101 };
      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getAiCategorizationTaskByIdStub, 101);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().indexData, {
        id: 99,
        name: "Updated aiCategorizationTask",
      });
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbUpdateAicategorizationtaskCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });
    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbUpdateAicategorizationtaskCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbUpdateAicategorizationtask", () => {
    it("should execute update successfully", async () => {
      const result = await dbUpdateAicategorizationtask({
        aiCategorizationTaskId: 99,
        session: "abc",
        requestId: "xyz",
      });

      expect(result).to.deep.equal({ id: 99 });
    });
  });
});
