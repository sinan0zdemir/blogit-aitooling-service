const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateAimoderationfeedbackCommand is exported from main code
describe("DbCreateAimoderationfeedbackCommand", () => {
  let DbCreateAimoderationfeedbackCommand, dbCreateAimoderationfeedback;
  let sandbox,
    AiModerationFeedbackStub,
    ElasticIndexerStub,
    getAiModerationFeedbackByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationFeedbackStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getAiModerationFeedbackByIdStub = sandbox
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

    ({ DbCreateAimoderationfeedbackCommand, dbCreateAimoderationfeedback } =
      proxyquire(
        "../../../../src/db-layer/main/aiModerationFeedback/dbCreateAimoderationfeedback",
        {
          models: { AiModerationFeedback: AiModerationFeedbackStub },
          serviceCommon: { ElasticIndexer: ElasticIndexerStub },
          "./utils/getAiModerationFeedbackById":
            getAiModerationFeedbackByIdStub,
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
      const cmd = new DbCreateAimoderationfeedbackCommand({});
      expect(cmd.commandName).to.equal("dbCreateAimoderationfeedback");
      expect(cmd.objectName).to.equal("aiModerationFeedback");
      expect(cmd.serviceLabel).to.equal("blogit-aitooling-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-aitooling-service-dbevent-aimoderationfeedback-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getAiModerationFeedbackById and indexData", async () => {
      const cmd = new DbCreateAimoderationfeedbackCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getAiModerationFeedbackByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing aiModerationFeedback if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockaiModerationFeedback = { update: updateStub, getData: () => ({ id: 2 }) };

      AiModerationFeedbackStub.findOne = sandbox.stub().resolves(mockaiModerationFeedback);
      AiModerationFeedbackStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          moderationTaskId: "moderationTaskId_value",
          
          userId: "userId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateAimoderationfeedbackCommand(input);
      await cmd.runDbCommand();

      expect(input.aiModerationFeedback).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new aiModerationFeedback if no unique match is found", async () => {
      AiModerationFeedbackStub.findOne = sandbox.stub().resolves(null);
      AiModerationFeedbackStub.findByPk = sandbox.stub().resolves(null);
      AiModerationFeedbackStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          moderationTaskId: "moderationTaskId_value",
          
          userId: "userId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateAimoderationfeedbackCommand(input);
      await cmd.runDbCommand();

      expect(input.aiModerationFeedback).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(AiModerationFeedbackStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      AiModerationFeedbackStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateAimoderationfeedbackCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateAimoderationfeedback", () => {
    it("should execute successfully and return dbData", async () => {
      AiModerationFeedbackStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "aiModerationFeedback" } };
      const result = await dbCreateAimoderationfeedback(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
