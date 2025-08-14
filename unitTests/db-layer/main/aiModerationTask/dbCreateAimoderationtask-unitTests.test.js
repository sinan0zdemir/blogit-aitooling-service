const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateAimoderationtaskCommand is exported from main code
describe("DbCreateAimoderationtaskCommand", () => {
  let DbCreateAimoderationtaskCommand, dbCreateAimoderationtask;
  let sandbox,
    AiModerationTaskStub,
    ElasticIndexerStub,
    getAiModerationTaskByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationTaskStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getAiModerationTaskByIdStub = sandbox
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

    ({ DbCreateAimoderationtaskCommand, dbCreateAimoderationtask } = proxyquire(
      "../../../../src/db-layer/main/aiModerationTask/dbCreateAimoderationtask",
      {
        models: { AiModerationTask: AiModerationTaskStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getAiModerationTaskById": getAiModerationTaskByIdStub,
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
      const cmd = new DbCreateAimoderationtaskCommand({});
      expect(cmd.commandName).to.equal("dbCreateAimoderationtask");
      expect(cmd.objectName).to.equal("aiModerationTask");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-aitooling-service-dbevent-aimoderationtask-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getAiModerationTaskById and indexData", async () => {
      const cmd = new DbCreateAimoderationtaskCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getAiModerationTaskByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing aiModerationTask if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockaiModerationTask = { update: updateStub, getData: () => ({ id: 2 }) };

      AiModerationTaskStub.findOne = sandbox.stub().resolves(mockaiModerationTask);
      AiModerationTaskStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          targetType: "targetType_value",
          
          targetId: "targetId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateAimoderationtaskCommand(input);
      await cmd.runDbCommand();

      expect(input.aiModerationTask).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new aiModerationTask if no unique match is found", async () => {
      AiModerationTaskStub.findOne = sandbox.stub().resolves(null);
      AiModerationTaskStub.findByPk = sandbox.stub().resolves(null);
      AiModerationTaskStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          targetType: "targetType_value",
          
          targetId: "targetId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateAimoderationtaskCommand(input);
      await cmd.runDbCommand();

      expect(input.aiModerationTask).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(AiModerationTaskStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      AiModerationTaskStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateAimoderationtaskCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateAimoderationtask", () => {
    it("should execute successfully and return dbData", async () => {
      AiModerationTaskStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "aiModerationTask" } };
      const result = await dbCreateAimoderationtask(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
