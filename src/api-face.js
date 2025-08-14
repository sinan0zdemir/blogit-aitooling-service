const { inject } = require("mindbricks-api-face");

module.exports = (app) => {
  const authUrl = (process.env.SERVICE_URL ?? "mindbricks.com").replace(
    process.env.SERVICE_SHORT_NAME,
    "auth",
  );

  const config = {
    name: "blogit - aiTooling",
    brand: {
      name: "blogit",
      image: "https://mindbricks.com/favicon.ico",
      moduleName: "aiTooling",
      version: process.env.SERVICE_VERSION || "1.0.0",
    },
    auth: {
      url: authUrl,
      loginPath: "/login",
      logoutPath: "/logout",
      currentUserPath: "/currentuser",
      authStrategy: "external",
      initialAuth: true,
    },
    dataObjects: [
      {
        name: "AiModerationTask",
        description:
          "A moderation request (automated or manual) for an article, comment, domain description, etc. Tracks input, moderation type/check, AI provider/model, status/lifecycle, result, and escalation/human feedback status.",
        reference: {
          tableName: "aiModerationTask",
          properties: [
            {
              name: "targetType",
              type: "Enum",
            },

            {
              name: "targetId",
              type: "ID",
            },

            {
              name: "moderationType",
              type: "Enum",
            },

            {
              name: "moderationStatus",
              type: "Enum",
            },

            {
              name: "aiProvider",
              type: "Enum",
            },

            {
              name: "aiModel",
              type: "String",
            },

            {
              name: "inputText",
              type: "Text",
            },

            {
              name: "aiRawRequest",
              type: "Object",
            },

            {
              name: "aiRawResponse",
              type: "Object",
            },

            {
              name: "moderationResult",
              type: "Object",
            },

            {
              name: "flaggedForEscalation",
              type: "Boolean",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/aimoderationtasks/{aiModerationTaskId}",
            title: "getAiModerationTask",
            query: [],

            parameters: [
              {
                key: "aiModerationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/aimoderationtasks",
            title: "createAiModerationTask",
            query: [],

            body: {
              type: "json",
              content: {
                targetType: "Enum",
                targetId: "ID",
                moderationType: "Enum",
                moderationStatus: "Enum",
                aiProvider: "Enum",
                aiModel: "String",
                inputText: "Text",
                aiRawRequest: "Object",
                aiRawResponse: "Object",
                moderationResult: "Object",
                flaggedForEscalation: "Boolean",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/aimoderationtasks/{aiModerationTaskId}",
            title: "updateAiModerationTask",
            query: [],

            body: {
              type: "json",
              content: {
                moderationStatus: "Enum",
                aiRawResponse: "Object",
                moderationResult: "Object",
                flaggedForEscalation: "Boolean",
              },
            },

            parameters: [
              {
                key: "aiModerationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/aimoderationtasks/{aiModerationTaskId}",
            title: "deleteAiModerationTask",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "aiModerationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/aimoderationtasks",
            title: "listAiModerationTasks",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "AiCategorizationTask",
        description:
          "A request/task to auto-classify an article, domain, or similar object for tag/category/domain assignment. Tracks input, AI provider/model, result, and human feedback/status.",
        reference: {
          tableName: "aiCategorizationTask",
          properties: [
            {
              name: "targetType",
              type: "Enum",
            },

            {
              name: "targetId",
              type: "ID",
            },

            {
              name: "inputText",
              type: "Text",
            },

            {
              name: "aiProvider",
              type: "Enum",
            },

            {
              name: "aiModel",
              type: "String",
            },

            {
              name: "categorizationStatus",
              type: "Enum",
            },

            {
              name: "aiRawRequest",
              type: "Object",
            },

            {
              name: "aiRawResponse",
              type: "Object",
            },

            {
              name: "categoryResult",
              type: "Object",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/aicategorizationtasks/{aiCategorizationTaskId}",
            title: "getAiCategorizationTask",
            query: [],

            parameters: [
              {
                key: "aiCategorizationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/aicategorizationtasks",
            title: "createAiCategorizationTask",
            query: [],

            body: {
              type: "json",
              content: {
                targetType: "Enum",
                targetId: "ID",
                inputText: "Text",
                aiProvider: "Enum",
                aiModel: "String",
                categorizationStatus: "Enum",
                aiRawRequest: "Object",
                aiRawResponse: "Object",
                categoryResult: "Object",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/aicategorizationtasks/{aiCategorizationTaskId}",
            title: "updateAiCategorizationTask",
            query: [],

            body: {
              type: "json",
              content: {
                categorizationStatus: "Enum",
                aiRawResponse: "Object",
                categoryResult: "Object",
              },
            },

            parameters: [
              {
                key: "aiCategorizationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/aicategorizationtasks/{aiCategorizationTaskId}",
            title: "deleteAiCategorizationTask",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "aiCategorizationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/aicategorizationtasks",
            title: "listAiCategorizationTasks",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "AiTranslationTask",
        description:
          "A request/task to use AI translation/localization for an article, comment, or similar text object. Tracks input, output, language info, AI provider/model, and feedback/status.",
        reference: {
          tableName: "aiTranslationTask",
          properties: [
            {
              name: "targetType",
              type: "Enum",
            },

            {
              name: "targetId",
              type: "ID",
            },

            {
              name: "sourceLanguage",
              type: "String",
            },

            {
              name: "targetLanguage",
              type: "String",
            },

            {
              name: "inputText",
              type: "Text",
            },

            {
              name: "aiProvider",
              type: "Enum",
            },

            {
              name: "aiModel",
              type: "String",
            },

            {
              name: "translationStatus",
              type: "Enum",
            },

            {
              name: "aiRawRequest",
              type: "Object",
            },

            {
              name: "aiRawResponse",
              type: "Object",
            },

            {
              name: "translatedText",
              type: "Text",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/aitranslationtasks/{aiTranslationTaskId}",
            title: "getAiTranslationTask",
            query: [],

            parameters: [
              {
                key: "aiTranslationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/aitranslationtasks",
            title: "createAiTranslationTask",
            query: [],

            body: {
              type: "json",
              content: {
                targetType: "Enum",
                targetId: "ID",
                sourceLanguage: "String",
                targetLanguage: "String",
                inputText: "Text",
                aiProvider: "Enum",
                aiModel: "String",
                translationStatus: "Enum",
                aiRawRequest: "Object",
                aiRawResponse: "Object",
                translatedText: "Text",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/aitranslationtasks/{aiTranslationTaskId}",
            title: "updateAiTranslationTask",
            query: [],

            body: {
              type: "json",
              content: {
                translationStatus: "Enum",
                aiRawResponse: "Object",
                translatedText: "Text",
              },
            },

            parameters: [
              {
                key: "aiTranslationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/aitranslationtasks/{aiTranslationTaskId}",
            title: "deleteAiTranslationTask",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "aiTranslationTaskId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/aitranslationtasks",
            title: "listAiTranslationTasks",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "AiModerationFeedback",
        description:
          "Manual (human) feedback, override, or escalation metadata appended to a moderation task—tracks action, description, and links to user who provided feedback, content, and moderation task.",
        reference: {
          tableName: "aiModerationFeedback",
          properties: [
            {
              name: "moderationTaskId",
              type: "ID",
            },

            {
              name: "userId",
              type: "ID",
            },

            {
              name: "feedbackType",
              type: "Enum",
            },

            {
              name: "feedbackText",
              type: "Text",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/aimoderationfeedbacks/{aiModerationFeedbackId}",
            title: "getAiModerationFeedback",
            query: [],

            parameters: [
              {
                key: "aiModerationFeedbackId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/aimoderationfeedbacks",
            title: "createAiModerationFeedback",
            query: [],

            body: {
              type: "json",
              content: {
                moderationTaskId: "ID",
                userId: "ID",
                feedbackType: "Enum",
                feedbackText: "Text",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/aimoderationfeedbacks/{aiModerationFeedbackId}",
            title: "updateAiModerationFeedback",
            query: [],

            body: {
              type: "json",
              content: {
                feedbackText: "Text",
              },
            },

            parameters: [
              {
                key: "aiModerationFeedbackId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/aimoderationfeedbacks/{aiModerationFeedbackId}",
            title: "deleteAiModerationFeedback",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "aiModerationFeedbackId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/aimoderationfeedback",
            title: "listAiModerationFeedback",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },
    ],
  };

  inject(app, config);
};
