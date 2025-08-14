const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getAiCategorizationTaskListByQuery module", () => {
  let sandbox;
  let getAiCategorizationTaskListByQuery;
  let AiCategorizationTaskStub;

  const fakeList = [
    { getData: () => ({ id: "1", name: "Item 1" }) },
    { getData: () => ({ id: "2", name: "Item 2" }) },
  ];

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiCategorizationTaskStub = {
      findAll: sandbox.stub().resolves(fakeList),
    };

    getAiCategorizationTaskListByQuery = proxyquire(
      "../../../../../src/db-layer/main/AiCategorizationTask/utils/getAiCategorizationTaskListByQuery",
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

  describe("getAiCategorizationTaskListByQuery", () => {
    it("should return list of getData() results if query is valid", async () => {
      const result = await getAiCategorizationTaskListByQuery({
        isActive: true,
      });

      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);

      sinon.assert.calledOnce(AiCategorizationTaskStub.findAll);
      sinon.assert.calledWithMatch(AiCategorizationTaskStub.findAll, {
        where: { isActive: true },
      });
    });

    it("should return [] if findAll returns null", async () => {
      AiCategorizationTaskStub.findAll.resolves(null);

      const result = await getAiCategorizationTaskListByQuery({
        active: false,
      });
      expect(result).to.deep.equal([]);
    });

    it("should return [] if findAll returns empty array", async () => {
      AiCategorizationTaskStub.findAll.resolves([]);

      const result = await getAiCategorizationTaskListByQuery({
        clientId: "xyz",
      });
      expect(result).to.deep.equal([]);
    });

    it("should return list of undefineds if getData() returns undefined", async () => {
      AiCategorizationTaskStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);

      const result = await getAiCategorizationTaskListByQuery({ active: true });
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getAiCategorizationTaskListByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getAiCategorizationTaskListByQuery("not-an-object");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw HttpServerError if findAll fails", async () => {
      AiCategorizationTaskStub.findAll.rejects(new Error("findAll failed"));

      try {
        await getAiCategorizationTaskListByQuery({ some: "query" });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiCategorizationTaskListByQuery",
        );
        expect(err.details.message).to.equal("findAll failed");
      }
    });
  });
});
