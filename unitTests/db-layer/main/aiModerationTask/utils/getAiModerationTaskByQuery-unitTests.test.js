const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getAiModerationTaskByQuery module", () => {
  let sandbox;
  let getAiModerationTaskByQuery;
  let AiModerationTaskStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test AiModerationTask",
    getData: () => ({ id: fakeId, name: "Test AiModerationTask" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationTaskStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getAiModerationTaskByQuery = proxyquire(
      "../../../../../src/db-layer/main/AiModerationTask/utils/getAiModerationTaskByQuery",
      {
        models: { AiModerationTask: AiModerationTaskStub },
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

  describe("getAiModerationTaskByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getAiModerationTaskByQuery({ id: fakeId });

      expect(result).to.deep.equal({
        id: fakeId,
        name: "Test AiModerationTask",
      });
      sinon.assert.calledOnce(AiModerationTaskStub.findOne);
      sinon.assert.calledWith(AiModerationTaskStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      AiModerationTaskStub.findOne.resolves(null);

      const result = await getAiModerationTaskByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(AiModerationTaskStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getAiModerationTaskByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getAiModerationTaskByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      AiModerationTaskStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getAiModerationTaskByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationTaskByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      AiModerationTaskStub.findOne.resolves({ getData: () => undefined });

      const result = await getAiModerationTaskByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
