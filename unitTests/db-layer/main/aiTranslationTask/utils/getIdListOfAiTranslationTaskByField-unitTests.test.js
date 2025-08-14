const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfAiTranslationTaskByField module", () => {
  let sandbox;
  let getIdListOfAiTranslationTaskByField;
  let AiTranslationTaskStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    AiTranslationTaskStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      targetType: "example-type",
    };

    getIdListOfAiTranslationTaskByField = proxyquire(
      "../../../../../src/db-layer/main/AiTranslationTask/utils/getIdListOfAiTranslationTaskByField",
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
          BadRequestError: class BadRequestError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "BadRequestError";
            }
          },
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getIdListOfAiTranslationTaskByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      AiTranslationTaskStub["targetType"] = "string";
      const result = await getIdListOfAiTranslationTaskByField(
        "targetType",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(AiTranslationTaskStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      AiTranslationTaskStub["targetType"] = "string";
      const result = await getIdListOfAiTranslationTaskByField(
        "targetType",
        "val",
        true,
      );
      const call = AiTranslationTaskStub.findAll.getCall(0);
      expect(call.args[0].where["targetType"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfAiTranslationTaskByField(
          "nonexistentField",
          "x",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      AiTranslationTaskStub["targetType"] = 123; // expects number

      try {
        await getIdListOfAiTranslationTaskByField(
          "targetType",
          "wrong-type",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      AiTranslationTaskStub.findAll.resolves([]);
      AiTranslationTaskStub["targetType"] = "string";

      try {
        await getIdListOfAiTranslationTaskByField(
          "targetType",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "AiTranslationTask with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      AiTranslationTaskStub.findAll.rejects(new Error("query failed"));
      AiTranslationTaskStub["targetType"] = "string";

      try {
        await getIdListOfAiTranslationTaskByField("targetType", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
