const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getAiTranslationTaskById module", () => {
  let sandbox;
  let getAiTranslationTaskById;
  let AiTranslationTaskStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test AiTranslationTask" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiTranslationTaskStub = {
      findOne: sandbox.stub().resolves({
        getData: () => fakeData,
      }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
    };

    getAiTranslationTaskById = proxyquire(
      "../../../../../src/db-layer/main/AiTranslationTask/utils/getAiTranslationTaskById",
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

  describe("getAiTranslationTaskById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getAiTranslationTaskById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(AiTranslationTaskStub.findOne);
      sinon.assert.calledWith(
        AiTranslationTaskStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getAiTranslationTaskById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(AiTranslationTaskStub.findAll);
      sinon.assert.calledWithMatch(AiTranslationTaskStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      AiTranslationTaskStub.findOne.resolves(null);
      const result = await getAiTranslationTaskById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      AiTranslationTaskStub.findAll.resolves([]);
      const result = await getAiTranslationTaskById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      AiTranslationTaskStub.findOne.rejects(new Error("DB failure"));
      try {
        await getAiTranslationTaskById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiTranslationTaskById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      AiTranslationTaskStub.findAll.rejects(new Error("array failure"));
      try {
        await getAiTranslationTaskById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiTranslationTaskById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      AiTranslationTaskStub.findOne.resolves({ getData: () => undefined });
      const result = await getAiTranslationTaskById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      AiTranslationTaskStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getAiTranslationTaskById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
