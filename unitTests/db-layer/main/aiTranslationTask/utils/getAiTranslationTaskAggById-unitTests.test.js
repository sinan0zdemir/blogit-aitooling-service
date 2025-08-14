const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getAiTranslationTaskAggById module", () => {
  let sandbox;
  let getAiTranslationTaskAggById;
  let AiTranslationTaskStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test AiTranslationTask" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiTranslationTaskStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getAiTranslationTaskAggById = proxyquire(
      "../../../../../src/db-layer/main/AiTranslationTask/utils/getAiTranslationTaskAggById",
      {
        models: { AiTranslationTask: AiTranslationTaskStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getAiTranslationTaskAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getAiTranslationTaskAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(AiTranslationTaskStub.findOne);
      sinon.assert.calledOnce(AiTranslationTaskStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getAiTranslationTaskAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(AiTranslationTaskStub.findAll);
      sinon.assert.calledOnce(AiTranslationTaskStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      AiTranslationTaskStub.findOne.resolves(null);
      const result = await getAiTranslationTaskAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      AiTranslationTaskStub.findAll.resolves([]);
      const result = await getAiTranslationTaskAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      AiTranslationTaskStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getAiTranslationTaskAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      AiTranslationTaskStub.findOne.resolves({ getData: () => undefined });
      const result = await getAiTranslationTaskAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      AiTranslationTaskStub.findOne.rejects(new Error("fail"));
      try {
        await getAiTranslationTaskAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiTranslationTaskAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      AiTranslationTaskStub.findAll.rejects(new Error("all fail"));
      try {
        await getAiTranslationTaskAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiTranslationTaskAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      AiTranslationTaskStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getAiTranslationTaskAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiTranslationTaskAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
