const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getAiModerationTaskListByQuery module", () => {
  let sandbox;
  let getAiModerationTaskListByQuery;
  let AiModerationTaskStub;

  const fakeList = [
    { getData: () => ({ id: "1", name: "Item 1" }) },
    { getData: () => ({ id: "2", name: "Item 2" }) },
  ];

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationTaskStub = {
      findAll: sandbox.stub().resolves(fakeList),
    };

    getAiModerationTaskListByQuery = proxyquire(
      "../../../../../src/db-layer/main/AiModerationTask/utils/getAiModerationTaskListByQuery",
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

  describe("getAiModerationTaskListByQuery", () => {
    it("should return list of getData() results if query is valid", async () => {
      const result = await getAiModerationTaskListByQuery({ isActive: true });

      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);

      sinon.assert.calledOnce(AiModerationTaskStub.findAll);
      sinon.assert.calledWithMatch(AiModerationTaskStub.findAll, {
        where: { isActive: true },
      });
    });

    it("should return [] if findAll returns null", async () => {
      AiModerationTaskStub.findAll.resolves(null);

      const result = await getAiModerationTaskListByQuery({ active: false });
      expect(result).to.deep.equal([]);
    });

    it("should return [] if findAll returns empty array", async () => {
      AiModerationTaskStub.findAll.resolves([]);

      const result = await getAiModerationTaskListByQuery({ clientId: "xyz" });
      expect(result).to.deep.equal([]);
    });

    it("should return list of undefineds if getData() returns undefined", async () => {
      AiModerationTaskStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);

      const result = await getAiModerationTaskListByQuery({ active: true });
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getAiModerationTaskListByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getAiModerationTaskListByQuery("not-an-object");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw HttpServerError if findAll fails", async () => {
      AiModerationTaskStub.findAll.rejects(new Error("findAll failed"));

      try {
        await getAiModerationTaskListByQuery({ some: "query" });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationTaskListByQuery",
        );
        expect(err.details.message).to.equal("findAll failed");
      }
    });
  });
});
