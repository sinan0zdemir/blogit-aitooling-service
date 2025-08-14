const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateAitranslationtaskCommand is exported from main code
describe("DbCreateAitranslationtaskCommand", () => {
  let DbCreateAitranslationtaskCommand, dbCreateAitranslationtask;
  let sandbox,
    AiTranslationTaskStub,
    ElasticIndexerStub,
    getAiTranslationTaskByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiTranslationTaskStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getAiTranslationTaskByIdStub = sandbox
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

    ({ DbCreateAitranslationtaskCommand, dbCreateAitranslationtask } =
      proxyquire(
        "../../../../src/db-layer/main/aiTranslationTask/dbCreateAitranslationtask",
        {
          models: { AiTranslationTask: AiTranslationTaskStub },
          serviceCommon: { ElasticIndexer: ElasticIndexerStub },
          "./utils/getAiTranslationTaskById": getAiTranslationTaskByIdStub,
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
      const cmd = new DbCreateAitranslationtaskCommand({});
      expect(cmd.commandName).to.equal("dbCreateAitranslationtask");
      expect(cmd.objectName).to.equal("aiTranslationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-aitooling-service-dbevent-aitranslationtask-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getAiTranslationTaskById and indexData", async () => {
      const cmd = new DbCreateAitranslationtaskCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getAiTranslationTaskByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing aiTranslationTask if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockaiTranslationTask = { update: updateStub, getData: () => ({ id: 2 }) };

      AiTranslationTaskStub.findOne = sandbox.stub().resolves(mockaiTranslationTask);
      AiTranslationTaskStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          targetType: "targetType_value",
          
          targetId: "targetId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateAitranslationtaskCommand(input);
      await cmd.runDbCommand();

      expect(input.aiTranslationTask).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new aiTranslationTask if no unique match is found", async () => {
      AiTranslationTaskStub.findOne = sandbox.stub().resolves(null);
      AiTranslationTaskStub.findByPk = sandbox.stub().resolves(null);
      AiTranslationTaskStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          targetType: "targetType_value",
          
          targetId: "targetId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateAitranslationtaskCommand(input);
      await cmd.runDbCommand();

      expect(input.aiTranslationTask).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(AiTranslationTaskStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      AiTranslationTaskStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateAitranslationtaskCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateAitranslationtask", () => {
    it("should execute successfully and return dbData", async () => {
      AiTranslationTaskStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "aiTranslationTask" } };
      const result = await dbCreateAitranslationtask(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
