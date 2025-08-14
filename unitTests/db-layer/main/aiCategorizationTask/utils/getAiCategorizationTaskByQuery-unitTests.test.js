const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getAiCategorizationTaskByQuery module", () => {
  let sandbox;
  let getAiCategorizationTaskByQuery;
  let AiCategorizationTaskStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test AiCategorizationTask",
    getData: () => ({ id: fakeId, name: "Test AiCategorizationTask" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiCategorizationTaskStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getAiCategorizationTaskByQuery = proxyquire(
      "../../../../../src/db-layer/main/AiCategorizationTask/utils/getAiCategorizationTaskByQuery",
      {
        models: { AiCategorizationTask: AiCategorizationTaskStub },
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
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getAiCategorizationTaskByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getAiCategorizationTaskByQuery({ id: fakeId });

      expect(result).to.deep.equal({
        id: fakeId,
        name: "Test AiCategorizationTask",
      });
      sinon.assert.calledOnce(AiCategorizationTaskStub.findOne);
      sinon.assert.calledWith(AiCategorizationTaskStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      AiCategorizationTaskStub.findOne.resolves(null);

      const result = await getAiCategorizationTaskByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(AiCategorizationTaskStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getAiCategorizationTaskByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getAiCategorizationTaskByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      AiCategorizationTaskStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getAiCategorizationTaskByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiCategorizationTaskByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      AiCategorizationTaskStub.findOne.resolves({ getData: () => undefined });

      const result = await getAiCategorizationTaskByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
