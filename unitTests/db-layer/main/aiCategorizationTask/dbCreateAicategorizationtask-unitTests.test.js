const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateAicategorizationtaskCommand is exported from main code
describe("DbCreateAicategorizationtaskCommand", () => {
  let DbCreateAicategorizationtaskCommand, dbCreateAicategorizationtask;
  let sandbox,
    AiCategorizationTaskStub,
    ElasticIndexerStub,
    getAiCategorizationTaskByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiCategorizationTaskStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getAiCategorizationTaskByIdStub = sandbox
      .stub()
      .resolves({ id: 1, name: "Mock Client" });

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input) {
        this.input = input;
        this.dataClause = input.dataClause || {};
        this.session = input.session;
        this.requestId = input.requestId;
        this.dbData = { id: 9 };
      }

      async runDbCommand() {}
      async execute() {
        return this.dbData;
      }
      loadHookFunctions() {}
      createEntityCacher() {}
      normalizeSequalizeOps(w) {
        return w;
      }
      createQueryCacheInvalidator() {}
    };

    ({ DbCreateAicategorizationtaskCommand, dbCreateAicategorizationtask } =
      proxyquire(
        "../../../../src/db-layer/main/aiCategorizationTask/dbCreateAicategorizationtask",
        {
          models: { AiCategorizationTask: AiCategorizationTaskStub },
          serviceCommon: { ElasticIndexer: ElasticIndexerStub },
          "./utils/getAiCategorizationTaskById":
            getAiCategorizationTaskByIdStub,
          dbCommand: { DBCreateSequelizeCommand: BaseCommandStub },
          "./query-cache-classes": {
            ClientQueryCacheInvalidator: sandbox.stub(),
          },
          common: {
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
    it("should assign initial properties", () => {
      const cmd = new DbCreateAicategorizationtaskCommand({});
      expect(cmd.commandName).to.equal("dbCreateAicategorizationtask");
      expect(cmd.objectName).to.equal("aiCategorizationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-aitooling-service-dbevent-aicategorizationtask-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getAiCategorizationTaskById and indexData", async () => {
      const cmd = new DbCreateAicategorizationtaskCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getAiCategorizationTaskByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing aiCategorizationTask if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockaiCategorizationTask = { update: updateStub, getData: () => ({ id: 2 }) };

      AiCategorizationTaskStub.findOne = sandbox.stub().resolves(mockaiCategorizationTask);
      AiCategorizationTaskStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          targetType: "targetType_value",
          
          targetId: "targetId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateAicategorizationtaskCommand(input);
      await cmd.runDbCommand();

      expect(input.aiCategorizationTask).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new aiCategorizationTask if no unique match is found", async () => {
      AiCategorizationTaskStub.findOne = sandbox.stub().resolves(null);
      AiCategorizationTaskStub.findByPk = sandbox.stub().resolves(null);
      AiCategorizationTaskStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          targetType: "targetType_value",
          
          targetId: "targetId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateAicategorizationtaskCommand(input);
      await cmd.runDbCommand();

      expect(input.aiCategorizationTask).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(AiCategorizationTaskStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      AiCategorizationTaskStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateAicategorizationtaskCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateAicategorizationtask", () => {
    it("should execute successfully and return dbData", async () => {
      AiCategorizationTaskStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "aiCategorizationTask" } };
      const result = await dbCreateAicategorizationtask(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
