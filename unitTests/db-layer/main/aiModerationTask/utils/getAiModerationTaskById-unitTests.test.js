const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getAiModerationTaskById module", () => {
  let sandbox;
  let getAiModerationTaskById;
  let AiModerationTaskStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test AiModerationTask" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiModerationTaskStub = {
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

    getAiModerationTaskById = proxyquire(
      "../../../../../src/db-layer/main/AiModerationTask/utils/getAiModerationTaskById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getAiModerationTaskById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getAiModerationTaskById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(AiModerationTaskStub.findOne);
      sinon.assert.calledWith(
        AiModerationTaskStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getAiModerationTaskById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(AiModerationTaskStub.findAll);
      sinon.assert.calledWithMatch(AiModerationTaskStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      AiModerationTaskStub.findOne.resolves(null);
      const result = await getAiModerationTaskById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      AiModerationTaskStub.findAll.resolves([]);
      const result = await getAiModerationTaskById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      AiModerationTaskStub.findOne.rejects(new Error("DB failure"));
      try {
        await getAiModerationTaskById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationTaskById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      AiModerationTaskStub.findAll.rejects(new Error("array failure"));
      try {
        await getAiModerationTaskById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingAiModerationTaskById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      AiModerationTaskStub.findOne.resolves({ getData: () => undefined });
      const result = await getAiModerationTaskById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      AiModerationTaskStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getAiModerationTaskById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
