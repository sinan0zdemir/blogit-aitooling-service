const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createAiCategorizationTask module", () => {
  let sandbox;
  let createAiCategorizationTask;
  let AiCategorizationTaskStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    targetType: "targetType_val",
    targetId: "targetId_val",
    aiProvider: "aiProvider_val",
    categorizationStatus: "categorizationStatus_val",
  };
  const mockCreatedAiCategorizationTask = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiCategorizationTaskStub = {
      create: sandbox.stub().resolves(mockCreatedAiCategorizationTask),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createAiCategorizationTask = proxyquire(
      "../../../../../src/db-layer/main/AiCategorizationTask/utils/createAiCategorizationTask",
      {
        models: { AiCategorizationTask: AiCategorizationTaskStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
          BadRequestError: class BadRequestError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "BadRequestError";
            }
          },
          newUUID: newUUIDStub,
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  const getValidInput = (overrides = {}) => ({
    ...baseValidInput,
    ...overrides,
  });

  describe("createAiCategorizationTask", () => {
    it("should create AiCategorizationTask and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createAiCategorizationTask(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(AiCategorizationTaskStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if AiCategorizationTask.create fails", async () => {
      AiCategorizationTaskStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createAiCategorizationTask(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingAiCategorizationTask",
        );
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createAiCategorizationTask(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createAiCategorizationTask(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        AiCategorizationTaskStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createAiCategorizationTask(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createAiCategorizationTask(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        AiCategorizationTaskStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["targetType"];
      try {
        await createAiCategorizationTask(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include(
          'Field "targetType" is required',
        );
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with aiCategorizationTask data", async () => {
      const input = getValidInput();
      await createAiCategorizationTask(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createAiCategorizationTask(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingAiCategorizationTask",
        );
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
