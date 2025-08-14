# REST API GUIDE

## blogit-aitooling-service

Provides centralized AI workflows for moderation (manual and automatic), article/domain categorization, and translation/localization. Integrates with multiple AI agents and exposes a lifecycle for all moderation, categorization, and translation requests, including status, outcomes, escalations, and human feedback.

## Architectural Design Credit and Contact Information

The architectural design of this microservice is credited to .
For inquiries, feedback, or further information regarding the architecture, please direct your communication to:

Email:

We encourage open communication and welcome any questions or discussions related to the architectural aspects of this microservice.

## Documentation Scope

Welcome to the official documentation for the AiTooling Service's REST API. This document is designed to provide a comprehensive guide to interfacing with our AiTooling Service exclusively through RESTful API endpoints.

**Intended Audience**

This documentation is intended for developers and integrators who are looking to interact with the AiTooling Service via HTTP requests for purposes such as creating, updating, deleting and querying AiTooling objects.

**Overview**

Within these pages, you will find detailed information on how to effectively utilize the REST API, including authentication methods, request and response formats, endpoint descriptions, and examples of common use cases.

Beyond REST
It's important to note that the AiTooling Service also supports alternative methods of interaction, such as gRPC and messaging via a Message Broker. These communication methods are beyond the scope of this document. For information regarding these protocols, please refer to their respective documentation.

## Authentication And Authorization

To ensure secure access to the AiTooling service's protected endpoints, a project-wide access token is required. This token serves as the primary method for authenticating requests to our service. However, it's important to note that access control varies across different routes:

**Protected Routes**:
Certain routes require specific authorization levels. Access to these routes is contingent upon the possession of a valid access token that meets the route-specific authorization criteria. Unauthorized requests to these routes will be rejected.

**Public Routes**:
The service also includes routes that are accessible without authentication. These public endpoints are designed for open access and do not require an access token.

### Token Locations

When including your access token in a request, ensure it is placed in one of the following specified locations. The service will sequentially search these locations for the token, utilizing the first one it encounters.

| Location             | Token Name / Param Name |
| -------------------- | ----------------------- |
| Query                | access_token            |
| Authorization Header | Bearer                  |
| Header               | blogit-access-token     |
| Cookie               | blogit-access-token     |

Please ensure the token is correctly placed in one of these locations, using the appropriate label as indicated. The service prioritizes these locations in the order listed, processing the first token it successfully identifies.

## Api Definitions

This section outlines the API endpoints available within the AiTooling service. Each endpoint can receive parameters through various methods, meticulously described in the following definitions. It's important to understand the flexibility in how parameters can be included in requests to effectively interact with the AiTooling service.

This service is configured to listen for HTTP requests on port `3004`,
serving both the main API interface and default administrative endpoints.

The following routes are available by default:

- **API Test Interface (API Face):** `/`
- **Swagger Documentation:** `/swagger`
- **Postman Collection Download:** `/getPostmanCollection`
- **Health Checks:** `/health` and `/admin/health`
- **Current Session Info:** `/currentuser`
- **Favicon:** `/favicon.ico`

This service is accessible via the following environment-specific URLs:

- **Preview:** `https://aiTooling-api-blogit.prw.mindbricks.com`
- **Staging:** `https://aiTooling-api-blogit.staging.mindbricks.com`
- **Production:** `https://aiTooling-api-blogit.prod.mindbricks.com`

**Parameter Inclusion Methods:**
Parameters can be incorporated into API requests in several ways, each with its designated location. Understanding these methods is crucial for correctly constructing your requests:

**Query Parameters:** Included directly in the URL's query string.

**Path Parameters:** Embedded within the URL's path.

**Body Parameters:** Sent within the JSON body of the request.

**Session Parameters:** Automatically read from the session object. This method is used for parameters that are intrinsic to the user's session, such as userId. When using an API that involves session parameters, you can omit these from your request. The service will automatically bind them to the route, provided that a session is associated with your request.

**Note on Session Parameters:**
Session parameters represent a unique method of parameter inclusion, relying on the context of the user's session. A common example of a session parameter is userId, which the service automatically associates with your request when a session exists. This feature ensures seamless integration of user-specific data without manual input for each request.

By adhering to the specified parameter inclusion methods, you can effectively utilize the AiTooling service's API endpoints. For detailed information on each endpoint, including required parameters and their accepted locations, refer to the individual API definitions below.

### Common Parameters

The `AiTooling` service's routes support several common parameters designed to modify and enhance the behavior of API requests. These parameters are not individually listed in the API route definitions to avoid repetition. Instead, refer to this section to understand how to leverage these common behaviors across different routes. Note that all common parameters should be included in the query part of the URL.

### Supported Common Parameters:

- **getJoins (BOOLEAN)**: Controls whether to retrieve associated objects along with the main object. By default, `getJoins` is assumed to be `true`. Set it to `false` if you prefer to receive only the main fields of an object, excluding its associations.

- **excludeCQRS (BOOLEAN)**: Applicable only when `getJoins` is `true`. By default, `excludeCQRS` is set to `false`. Enabling this parameter (`true`) omits non-local associations, which are typically more resource-intensive as they require querying external services like ElasticSearch for additional information. Use this to optimize response times and resource usage.

- **requestId (String)**: Identifies a request to enable tracking through the service's log chain. A random hex string of 32 characters is assigned by default. If you wish to use a custom `requestId`, simply include it in your query parameters.

- **caching (BOOLEAN)**: Determines the use of caching for query routes. By default, caching is enabled (`true`). To ensure the freshest data directly from the database, set this parameter to `false`, bypassing the cache.

- **cacheTTL (Integer)**: Specifies the Time-To-Live (TTL) for query caching, in seconds. This is particularly useful for adjusting the default caching duration (5 minutes) for `get list` queries. Setting a custom `cacheTTL` allows you to fine-tune the cache lifespan to meet your needs.

- **pageNumber (Integer)**: For paginated `get list` routes, this parameter selects which page of results to retrieve. The default is `1`, indicating the first page. To disable pagination and retrieve all results, set `pageNumber` to `0`.

- **pageRowCount (Integer)**: In conjunction with paginated routes, this parameter defines the number of records per page. The default value is `25`. Adjusting `pageRowCount` allows you to control the volume of data returned in a single request.

By utilizing these common parameters, you can tailor the behavior of API requests to suit your specific requirements, ensuring optimal performance and usability of the `AiTooling` service.

### Error Response

If a request encounters an issue, whether due to a logical fault or a technical problem, the service responds with a standardized JSON error structure. The HTTP status code within this response indicates the nature of the error, utilizing commonly recognized codes for clarity:

- **400 Bad Request**: The request was improperly formatted or contained invalid parameters, preventing the server from processing it.
- **401 Unauthorized**: The request lacked valid authentication credentials or the credentials provided do not grant access to the requested resource.
- **404 Not Found**: The requested resource was not found on the server.
- **500 Internal Server Error**: The server encountered an unexpected condition that prevented it from fulfilling the request.

Each error response is structured to provide meaningful insight into the problem, assisting in diagnosing and resolving issues efficiently.

```js
{
  "result": "ERR",
  "status": 400,
  "message": "errMsg_organizationIdisNotAValidID",
  "errCode": 400,
  "date": "2024-03-19T12:13:54.124Z",
  "detail": "String"
}
```

### Object Structure of a Successfull Response

When the `AiTooling` service processes requests successfully, it wraps the requested resource(s) within a JSON envelope. This envelope not only contains the data but also includes essential metadata, such as configuration details and pagination information, to enrich the response and provide context to the client.

**Key Characteristics of the Response Envelope:**

- **Data Presentation**: Depending on the nature of the request, the service returns either a single data object or an array of objects encapsulated within the JSON envelope.
  - **Creation and Update Routes**: These routes return the unmodified (pure) form of the data object(s), without any associations to other data objects.
  - **Delete Routes**: Even though the data is removed from the database, the last known state of the data object(s) is returned in its pure form.
  - **Get Requests**: A single data object is returned in JSON format.
  - **Get List Requests**: An array of data objects is provided, reflecting a collection of resources.

- **Data Structure and Joins**: The complexity of the data structure in the response can vary based on the route's architectural design and the join options specified in the request. The architecture might inherently limit join operations, or they might be dynamically controlled through query parameters.
  - **Pure Data Forms**: In some cases, the response mirrors the exact structure found in the primary data table, without extensions.
  - **Extended Data Forms**: Alternatively, responses might include data extended through joins with tables within the same service or aggregated from external sources, such as ElasticSearch indices related to other services.
  - **Join Varieties**: The extensions might involve one-to-one joins, resulting in single object associations, or one-to-many joins, leading to an array of objects. In certain instances, the data might even feature nested inclusions from other data objects.

**Design Considerations**: The structure of a route's response data is meticulously crafted during the service's architectural planning. This design ensures that responses adequately reflect the intended data relationships and service logic, providing clients with rich and meaningful information.

**Brief Data**: Certain routes return a condensed version of the object data, intentionally selecting only specific fields deemed useful for that request. In such instances, the route documentation will detail the properties included in the response, guiding developers on what to expect.

### API Response Structure

The API utilizes a standardized JSON envelope to encapsulate responses. This envelope is designed to consistently deliver both the requested data and essential metadata, ensuring that clients can efficiently interpret and utilize the response.

**HTTP Status Codes:**

- **200 OK**: This status code is returned for successful GET, GETLIST, UPDATE, or DELETE operations, indicating that the request has been processed successfully.
- **201 Created**: This status code is specific to CREATE operations, signifying that the requested resource has been successfully created.

**Success Response Format:**

For successful operations, the response includes a `"status": "OK"` property, signaling the successful execution of the request. The structure of a successful response is outlined below:

```json
{
  "status":"OK",
  "statusCode": 200,
  "elapsedMs":126,
  "ssoTime":120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName":"products",
  "method":"GET",
  "action":"getList",
  "appVersion":"Version",
  "rowCount":3
  "products":[{},{},{}],
  "paging": {
    "pageNumber":1,
    "pageRowCount":25,
    "totalRowCount":3,
    "pageCount":1
  },
  "filters": [],
  "uiPermissions": []
}
```

- **`products`**: In this example, this key contains the actual response content, which may be a single object or an array of objects depending on the operation performed.

**Handling Errors:**

For details on handling error scenarios and understanding the structure of error responses, please refer to the "Error Response" section provided earlier in this documentation. It outlines how error conditions are communicated, including the use of HTTP status codes and standardized JSON structures for error messages.

**Route Validation Layers:**

Route Validations may be executed in 4 different layers. The layer is a kind of time definition in the route life cycle. Note that while conditional check times are defined by layers, the fetch actions are defined by access times.

`layer1`: "The first layer of route life cycle which is just after the request parameters are validated and the request is in controller. Any script, validation or data operation in this layer can access the route parameters only. The beforeInstance data is not ready yet."

`layer2`: "The second layer of route life cycle which is just after beforeInstance data is collected before the main operation of the route and the main operation is not started yet. In this layer the collected supplementary data is accessable with the route parameters."

`layer3`: "The third layer of route life cycle which is just after the main operation of the route is completed. In this layer the main operation result is accessable with the beforeInstance data and route parameters. Note that the afterInstance data is not ready yet."

`layer4`: "The last layer of route life cycle which is just after afterInstance supplementary data is collected. In this layer the afterInstance data is accessable with the main operation result, beforeInstance data and route parameters."

## Resources

AiTooling service provides the following resources which are stored in its own database as a data object. Note that a resource for an api access is a data object for the service.

### AiModerationTask resource

_Resource Definition_ : A moderation request (automated or manual) for an article, comment, domain description, etc. Tracks input, moderation type/check, AI provider/model, status/lifecycle, result, and escalation/human feedback status.
_AiModerationTask Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **targetType** | Enum | | | _What type of content is being moderated: 0=article, 1=comment, 2=domain_ |
| **targetId** | ID | | | _ID of the content to moderate: articleId/commentId/domainId, as per targetType._ |
| **moderationType** | Enum | | | _Type of moderation check: 0=general, 1=toxicity, 2=spam, 3=policy, 4=copyright, 5=custom. Config-driven._ |
| **moderationStatus** | Enum | | | _Status: 0=queued, 1=running, 2=flagged, 3=reviewed, 4=approved, 5=rejected, 6=escalated, 7=error_ |
| **aiProvider** | Enum | | | _AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other_ |
| **aiModel** | String | | | _Name/id of the model used (e.g. gpt-4, claude, palm2, etc)_ |
| **inputText** | Text | | | _Snapshot of text/content that was moderated/reviewed._ |
| **aiRawRequest** | Object | | | _Raw input/payload sent to AI provider (JSON)._ |
| **aiRawResponse** | Object | | | _Raw full result from AI provider (JSON)._ |
| **moderationResult** | Object | | | _Normalized, structured moderation output (violation: bool, violatedPolicies, scores, suggested actions, etc) as defined by internal schema._ |
| **flaggedForEscalation** | Boolean | | | _Whether this task was flagged for escalation to human moderator or admin._ |

#### Enum Properties

Enum properties are represented as Small Integer values (0-255) in the database. The values are mapped to their corresponding names in the application layer.

##### targetType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **article** | `"article""` | 0 |
| **comment** | `"comment""` | 1 |
| **domain** | `"domain""` | 2 |

##### moderationType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **general** | `"general""` | 0 |
| **toxicity** | `"toxicity""` | 1 |
| **spam** | `"spam""` | 2 |
| **policy** | `"policy""` | 3 |
| **copyright** | `"copyright""` | 4 |
| **custom** | `"custom""` | 5 |

##### moderationStatus Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **queued** | `"queued""` | 0 |
| **running** | `"running""` | 1 |
| **flagged** | `"flagged""` | 2 |
| **reviewed** | `"reviewed""` | 3 |
| **approved** | `"approved""` | 4 |
| **rejected** | `"rejected""` | 5 |
| **escalated** | `"escalated""` | 6 |
| **error** | `"error""` | 7 |

##### aiProvider Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **openai** | `"openai""` | 0 |
| **anthropic** | `"anthropic""` | 1 |
| **google** | `"google""` | 2 |
| **manual** | `"manual""` | 3 |
| **other** | `"other""` | 4 |

### AiCategorizationTask resource

_Resource Definition_ : A request/task to auto-classify an article, domain, or similar object for tag/category/domain assignment. Tracks input, AI provider/model, result, and human feedback/status.
_AiCategorizationTask Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **targetType** | Enum | | | _What type of object is being categorized: 0=article, 1=domain_ |
| **targetId** | ID | | | _ID of object (articleId/domainId) being categorized._ |
| **inputText** | Text | | | _Snapshot of the text/content used for categorization._ |
| **aiProvider** | Enum | | | _AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other_ |
| **aiModel** | String | | | _Name/id of the model used (e.g. gpt-4, claude, etc)_ |
| **categorizationStatus** | Enum | | | _Status: 0=queued, 1=running, 2=suggested, 3=reviewed, 4=approved, 5=rejected, 6=error_ |
| **aiRawRequest** | Object | | | _Raw input/payload sent to AI provider (JSON)._ |
| **aiRawResponse** | Object | | | _Raw full result from AI provider (JSON)._ |
| **categoryResult** | Object | | | _Normalized, structured category suggestion output (suggested categories/domains/tags, confidence, rationale, etc)._ |

#### Enum Properties

Enum properties are represented as Small Integer values (0-255) in the database. The values are mapped to their corresponding names in the application layer.

##### targetType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **article** | `"article""` | 0 |
| **domain** | `"domain""` | 1 |

##### aiProvider Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **openai** | `"openai""` | 0 |
| **anthropic** | `"anthropic""` | 1 |
| **google** | `"google""` | 2 |
| **manual** | `"manual""` | 3 |
| **other** | `"other""` | 4 |

##### categorizationStatus Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **queued** | `"queued""` | 0 |
| **running** | `"running""` | 1 |
| **suggested** | `"suggested""` | 2 |
| **reviewed** | `"reviewed""` | 3 |
| **approved** | `"approved""` | 4 |
| **rejected** | `"rejected""` | 5 |
| **error** | `"error""` | 6 |

### AiTranslationTask resource

_Resource Definition_ : A request/task to use AI translation/localization for an article, comment, or similar text object. Tracks input, output, language info, AI provider/model, and feedback/status.
_AiTranslationTask Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **targetType** | Enum | | | _Content type being translated: 0=article, 1=comment, 2=domain._ |
| **targetId** | ID | | | _ID of object being translated: articleId, commentId, domainId._ |
| **sourceLanguage** | String | | | _Language code of the original content (ISO 639-1, e.g. en, de, fr)._ |
| **targetLanguage** | String | | | _Language code for translation output (ISO 639-1, e.g. en, de, fr)._ |
| **inputText** | Text | | | _Original text to translate._ |
| **aiProvider** | Enum | | | _AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other_ |
| **aiModel** | String | | | _Name/id of the model used._ |
| **translationStatus** | Enum | | | _Status: 0=queued, 1=running, 2=translated, 3=reviewed, 4=approved, 5=rejected, 6=error_ |
| **aiRawRequest** | Object | | | _Raw AI API request._ |
| **aiRawResponse** | Object | | | _Raw AI output._ |
| **translatedText** | Text | | | _Resulting translated content._ |

#### Enum Properties

Enum properties are represented as Small Integer values (0-255) in the database. The values are mapped to their corresponding names in the application layer.

##### targetType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **article** | `"article""` | 0 |
| **comment** | `"comment""` | 1 |
| **domain** | `"domain""` | 2 |

##### aiProvider Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **openai** | `"openai""` | 0 |
| **anthropic** | `"anthropic""` | 1 |
| **google** | `"google""` | 2 |
| **manual** | `"manual""` | 3 |
| **other** | `"other""` | 4 |

##### translationStatus Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **queued** | `"queued""` | 0 |
| **running** | `"running""` | 1 |
| **translated** | `"translated""` | 2 |
| **reviewed** | `"reviewed""` | 3 |
| **approved** | `"approved""` | 4 |
| **rejected** | `"rejected""` | 5 |
| **error** | `"error""` | 6 |

### AiModerationFeedback resource

_Resource Definition_ : Manual (human) feedback, override, or escalation metadata appended to a moderation task—tracks action, description, and links to user who provided feedback, content, and moderation task.
_AiModerationFeedback Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **moderationTaskId** | ID | | | _Linked moderation task id._ |
| **userId** | ID | | | _ID of user (moderator/admin/member) who provided feedback._ |
| **feedbackType** | Enum | | | _Kind of feedback: 0=approve, 1=reject, 2=escalate, 3=comment, 4=override, 5=other._ |
| **feedbackText** | Text | | | _Any structured comments, rationale, moderation summary, or explanations._ |

#### Enum Properties

Enum properties are represented as Small Integer values (0-255) in the database. The values are mapped to their corresponding names in the application layer.

##### feedbackType Enum Property

_Enum Options_
| Name | Value | Index |
| ---- | ----- | ----- |
| **approve** | `"approve""` | 0 |
| **reject** | `"reject""` | 1 |
| **escalate** | `"escalate""` | 2 |
| **comment** | `"comment""` | 3 |
| **override** | `"override""` | 4 |
| **other** | `"other""` | 5 |

## Crud Routes

### Route: getAiModerationTask

_Route Definition_ : Fetch a single moderation task by id.

_Route Type_ : get

_Default access route_ : _GET_ `/aimoderationtasks/:aiModerationTaskId`

#### Parameters

The getAiModerationTask api has got 1 parameter

| Parameter          | Type | Required | Population                         |
| ------------------ | ---- | -------- | ---------------------------------- |
| aiModerationTaskId | ID   | true     | request.params?.aiModerationTaskId |

To access the api you can use the **REST** controller with the path **GET /aimoderationtasks/:aiModerationTaskId**

```js
axios({
  method: "GET",
  url: `/aimoderationtasks/${aiModerationTaskId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationTask",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "aiModerationTask": { "id": "ID", "isActive": true }
}
```

### Route: createAiModerationTask

_Route Definition_ : Create a moderation task—AI moderation will be triggered by subsequent handler logic as needed.

_Route Type_ : create

_Default access route_ : _POST_ `/aimoderationtasks`

#### Parameters

The createAiModerationTask api has got 11 parameters

| Parameter            | Type    | Required | Population                         |
| -------------------- | ------- | -------- | ---------------------------------- |
| targetType           | Enum    | true     | request.body?.targetType           |
| targetId             | ID      | true     | request.body?.targetId             |
| moderationType       | Enum    | true     | request.body?.moderationType       |
| moderationStatus     | Enum    | true     | request.body?.moderationStatus     |
| aiProvider           | Enum    | true     | request.body?.aiProvider           |
| aiModel              | String  | false    | request.body?.aiModel              |
| inputText            | Text    | false    | request.body?.inputText            |
| aiRawRequest         | Object  | false    | request.body?.aiRawRequest         |
| aiRawResponse        | Object  | false    | request.body?.aiRawResponse        |
| moderationResult     | Object  | false    | request.body?.moderationResult     |
| flaggedForEscalation | Boolean | false    | request.body?.flaggedForEscalation |

To access the api you can use the **REST** controller with the path **POST /aimoderationtasks**

```js
axios({
  method: "POST",
  url: "/aimoderationtasks",
  data: {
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
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationTask",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "aiModerationTask": { "id": "ID", "isActive": true }
}
```

### Route: updateAiModerationTask

_Route Definition_ : Update a moderation task (status, result, escalation flags, etc).

_Route Type_ : update

_Default access route_ : _PATCH_ `/aimoderationtasks/:aiModerationTaskId`

#### Parameters

The updateAiModerationTask api has got 5 parameters

| Parameter            | Type    | Required | Population                         |
| -------------------- | ------- | -------- | ---------------------------------- |
| aiModerationTaskId   | ID      | true     | request.params?.aiModerationTaskId |
| moderationStatus     | Enum    | false    | request.body?.moderationStatus     |
| aiRawResponse        | Object  | false    | request.body?.aiRawResponse        |
| moderationResult     | Object  | false    | request.body?.moderationResult     |
| flaggedForEscalation | Boolean | false    | request.body?.flaggedForEscalation |

To access the api you can use the **REST** controller with the path **PATCH /aimoderationtasks/:aiModerationTaskId**

```js
axios({
  method: "PATCH",
  url: `/aimoderationtasks/${aiModerationTaskId}`,
  data: {
    moderationStatus: "Enum",
    aiRawResponse: "Object",
    moderationResult: "Object",
    flaggedForEscalation: "Boolean",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationTask",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "aiModerationTask": { "id": "ID", "isActive": true }
}
```

### Route: deleteAiModerationTask

_Route Definition_ : Soft-delete a moderation task.

_Route Type_ : delete

_Default access route_ : _DELETE_ `/aimoderationtasks/:aiModerationTaskId`

#### Parameters

The deleteAiModerationTask api has got 1 parameter

| Parameter          | Type | Required | Population                         |
| ------------------ | ---- | -------- | ---------------------------------- |
| aiModerationTaskId | ID   | true     | request.params?.aiModerationTaskId |

To access the api you can use the **REST** controller with the path **DELETE /aimoderationtasks/:aiModerationTaskId**

```js
axios({
  method: "DELETE",
  url: `/aimoderationtasks/${aiModerationTaskId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationTask",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "aiModerationTask": { "id": "ID", "isActive": false }
}
```

### Route: listAiModerationTasks

_Route Definition_ : List all moderation tasks filtered by content, type, status, etc.

_Route Type_ : getList

_Default access route_ : _GET_ `/aimoderationtasks`

The listAiModerationTasks api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /aimoderationtasks**

```js
axios({
  method: "GET",
  url: "/aimoderationtasks",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationTasks`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationTasks",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "aiModerationTasks": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: getAiCategorizationTask

_Route Definition_ : Fetch a single categorization task by id.

_Route Type_ : get

_Default access route_ : _GET_ `/aicategorizationtasks/:aiCategorizationTaskId`

#### Parameters

The getAiCategorizationTask api has got 1 parameter

| Parameter              | Type | Required | Population                             |
| ---------------------- | ---- | -------- | -------------------------------------- |
| aiCategorizationTaskId | ID   | true     | request.params?.aiCategorizationTaskId |

To access the api you can use the **REST** controller with the path **GET /aicategorizationtasks/:aiCategorizationTaskId**

```js
axios({
  method: "GET",
  url: `/aicategorizationtasks/${aiCategorizationTaskId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiCategorizationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiCategorizationTask",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "aiCategorizationTask": { "id": "ID", "isActive": true }
}
```

### Route: createAiCategorizationTask

_Route Definition_ : Create a categorization task—AI categorization is performed by background handlers.

_Route Type_ : create

_Default access route_ : _POST_ `/aicategorizationtasks`

#### Parameters

The createAiCategorizationTask api has got 9 parameters

| Parameter            | Type   | Required | Population                         |
| -------------------- | ------ | -------- | ---------------------------------- |
| targetType           | Enum   | true     | request.body?.targetType           |
| targetId             | ID     | true     | request.body?.targetId             |
| inputText            | Text   | false    | request.body?.inputText            |
| aiProvider           | Enum   | true     | request.body?.aiProvider           |
| aiModel              | String | false    | request.body?.aiModel              |
| categorizationStatus | Enum   | true     | request.body?.categorizationStatus |
| aiRawRequest         | Object | false    | request.body?.aiRawRequest         |
| aiRawResponse        | Object | false    | request.body?.aiRawResponse        |
| categoryResult       | Object | false    | request.body?.categoryResult       |

To access the api you can use the **REST** controller with the path **POST /aicategorizationtasks**

```js
axios({
  method: "POST",
  url: "/aicategorizationtasks",
  data: {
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
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiCategorizationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiCategorizationTask",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "aiCategorizationTask": { "id": "ID", "isActive": true }
}
```

### Route: updateAiCategorizationTask

_Route Definition_ : Update a categorization task (status, result, etc).

_Route Type_ : update

_Default access route_ : _PATCH_ `/aicategorizationtasks/:aiCategorizationTaskId`

#### Parameters

The updateAiCategorizationTask api has got 4 parameters

| Parameter              | Type   | Required | Population                             |
| ---------------------- | ------ | -------- | -------------------------------------- |
| aiCategorizationTaskId | ID     | true     | request.params?.aiCategorizationTaskId |
| categorizationStatus   | Enum   | false    | request.body?.categorizationStatus     |
| aiRawResponse          | Object | false    | request.body?.aiRawResponse            |
| categoryResult         | Object | false    | request.body?.categoryResult           |

To access the api you can use the **REST** controller with the path **PATCH /aicategorizationtasks/:aiCategorizationTaskId**

```js
axios({
  method: "PATCH",
  url: `/aicategorizationtasks/${aiCategorizationTaskId}`,
  data: {
    categorizationStatus: "Enum",
    aiRawResponse: "Object",
    categoryResult: "Object",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiCategorizationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiCategorizationTask",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "aiCategorizationTask": { "id": "ID", "isActive": true }
}
```

### Route: deleteAiCategorizationTask

_Route Definition_ : Soft-delete a categorization task.

_Route Type_ : delete

_Default access route_ : _DELETE_ `/aicategorizationtasks/:aiCategorizationTaskId`

#### Parameters

The deleteAiCategorizationTask api has got 1 parameter

| Parameter              | Type | Required | Population                             |
| ---------------------- | ---- | -------- | -------------------------------------- |
| aiCategorizationTaskId | ID   | true     | request.params?.aiCategorizationTaskId |

To access the api you can use the **REST** controller with the path **DELETE /aicategorizationtasks/:aiCategorizationTaskId**

```js
axios({
  method: "DELETE",
  url: `/aicategorizationtasks/${aiCategorizationTaskId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiCategorizationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiCategorizationTask",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "aiCategorizationTask": { "id": "ID", "isActive": false }
}
```

### Route: listAiCategorizationTasks

_Route Definition_ : List all categorization tasks filtered by content, type, status, provider, etc.

_Route Type_ : getList

_Default access route_ : _GET_ `/aicategorizationtasks`

The listAiCategorizationTasks api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /aicategorizationtasks**

```js
axios({
  method: "GET",
  url: "/aicategorizationtasks",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiCategorizationTasks`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiCategorizationTasks",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "aiCategorizationTasks": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: getAiTranslationTask

_Route Definition_ : Fetch a single translation task by id.

_Route Type_ : get

_Default access route_ : _GET_ `/aitranslationtasks/:aiTranslationTaskId`

#### Parameters

The getAiTranslationTask api has got 1 parameter

| Parameter           | Type | Required | Population                          |
| ------------------- | ---- | -------- | ----------------------------------- |
| aiTranslationTaskId | ID   | true     | request.params?.aiTranslationTaskId |

To access the api you can use the **REST** controller with the path **GET /aitranslationtasks/:aiTranslationTaskId**

```js
axios({
  method: "GET",
  url: `/aitranslationtasks/${aiTranslationTaskId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiTranslationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiTranslationTask",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "aiTranslationTask": { "id": "ID", "isActive": true }
}
```

### Route: createAiTranslationTask

_Route Definition_ : Create an AI translation task—executed by subsequent workflow logic.

_Route Type_ : create

_Default access route_ : _POST_ `/aitranslationtasks`

#### Parameters

The createAiTranslationTask api has got 11 parameters

| Parameter         | Type   | Required | Population                      |
| ----------------- | ------ | -------- | ------------------------------- |
| targetType        | Enum   | true     | request.body?.targetType        |
| targetId          | ID     | true     | request.body?.targetId          |
| sourceLanguage    | String | false    | request.body?.sourceLanguage    |
| targetLanguage    | String | true     | request.body?.targetLanguage    |
| inputText         | Text   | false    | request.body?.inputText         |
| aiProvider        | Enum   | true     | request.body?.aiProvider        |
| aiModel           | String | false    | request.body?.aiModel           |
| translationStatus | Enum   | true     | request.body?.translationStatus |
| aiRawRequest      | Object | false    | request.body?.aiRawRequest      |
| aiRawResponse     | Object | false    | request.body?.aiRawResponse     |
| translatedText    | Text   | false    | request.body?.translatedText    |

To access the api you can use the **REST** controller with the path **POST /aitranslationtasks**

```js
axios({
  method: "POST",
  url: "/aitranslationtasks",
  data: {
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
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiTranslationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiTranslationTask",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "aiTranslationTask": { "id": "ID", "isActive": true }
}
```

### Route: updateAiTranslationTask

_Route Definition_ : Update a translation task (status, output, etc.)

_Route Type_ : update

_Default access route_ : _PATCH_ `/aitranslationtasks/:aiTranslationTaskId`

#### Parameters

The updateAiTranslationTask api has got 4 parameters

| Parameter           | Type   | Required | Population                          |
| ------------------- | ------ | -------- | ----------------------------------- |
| aiTranslationTaskId | ID     | true     | request.params?.aiTranslationTaskId |
| translationStatus   | Enum   | false    | request.body?.translationStatus     |
| aiRawResponse       | Object | false    | request.body?.aiRawResponse         |
| translatedText      | Text   | false    | request.body?.translatedText        |

To access the api you can use the **REST** controller with the path **PATCH /aitranslationtasks/:aiTranslationTaskId**

```js
axios({
  method: "PATCH",
  url: `/aitranslationtasks/${aiTranslationTaskId}`,
  data: {
    translationStatus: "Enum",
    aiRawResponse: "Object",
    translatedText: "Text",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiTranslationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiTranslationTask",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "aiTranslationTask": { "id": "ID", "isActive": true }
}
```

### Route: deleteAiTranslationTask

_Route Definition_ : Soft-delete a translation task.

_Route Type_ : delete

_Default access route_ : _DELETE_ `/aitranslationtasks/:aiTranslationTaskId`

#### Parameters

The deleteAiTranslationTask api has got 1 parameter

| Parameter           | Type | Required | Population                          |
| ------------------- | ---- | -------- | ----------------------------------- |
| aiTranslationTaskId | ID   | true     | request.params?.aiTranslationTaskId |

To access the api you can use the **REST** controller with the path **DELETE /aitranslationtasks/:aiTranslationTaskId**

```js
axios({
  method: "DELETE",
  url: `/aitranslationtasks/${aiTranslationTaskId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiTranslationTask`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiTranslationTask",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "aiTranslationTask": { "id": "ID", "isActive": false }
}
```

### Route: listAiTranslationTasks

_Route Definition_ : List all translation tasks, filtered by type, target, language, status, etc.

_Route Type_ : getList

_Default access route_ : _GET_ `/aitranslationtasks`

The listAiTranslationTasks api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /aitranslationtasks**

```js
axios({
  method: "GET",
  url: "/aitranslationtasks",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiTranslationTasks`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiTranslationTasks",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "aiTranslationTasks": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: getAiModerationFeedback

_Route Definition_ : Fetch a single moderation feedback object by id.

_Route Type_ : get

_Default access route_ : _GET_ `/aimoderationfeedbacks/:aiModerationFeedbackId`

#### Parameters

The getAiModerationFeedback api has got 1 parameter

| Parameter              | Type | Required | Population                             |
| ---------------------- | ---- | -------- | -------------------------------------- |
| aiModerationFeedbackId | ID   | true     | request.params?.aiModerationFeedbackId |

To access the api you can use the **REST** controller with the path **GET /aimoderationfeedbacks/:aiModerationFeedbackId**

```js
axios({
  method: "GET",
  url: `/aimoderationfeedbacks/${aiModerationFeedbackId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationFeedback`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationFeedback",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "aiModerationFeedback": { "id": "ID", "isActive": true }
}
```

### Route: createAiModerationFeedback

_Route Definition_ : Create a new moderation feedback object for a task (e.g., approve/reject/escalate with comment).

_Route Type_ : create

_Default access route_ : _POST_ `/aimoderationfeedbacks`

#### Parameters

The createAiModerationFeedback api has got 4 parameters

| Parameter        | Type | Required | Population                     |
| ---------------- | ---- | -------- | ------------------------------ |
| moderationTaskId | ID   | true     | request.body?.moderationTaskId |
| userId           | ID   | true     | request.body?.userId           |
| feedbackType     | Enum | true     | request.body?.feedbackType     |
| feedbackText     | Text | false    | request.body?.feedbackText     |

To access the api you can use the **REST** controller with the path **POST /aimoderationfeedbacks**

```js
axios({
  method: "POST",
  url: "/aimoderationfeedbacks",
  data: {
    moderationTaskId: "ID",
    userId: "ID",
    feedbackType: "Enum",
    feedbackText: "Text",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationFeedback`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationFeedback",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "aiModerationFeedback": { "id": "ID", "isActive": true }
}
```

### Route: updateAiModerationFeedback

_Route Definition_ : Update moderation feedback (text/comment only—type/links not modifiable).

_Route Type_ : update

_Default access route_ : _PATCH_ `/aimoderationfeedbacks/:aiModerationFeedbackId`

#### Parameters

The updateAiModerationFeedback api has got 2 parameters

| Parameter              | Type | Required | Population                             |
| ---------------------- | ---- | -------- | -------------------------------------- |
| aiModerationFeedbackId | ID   | true     | request.params?.aiModerationFeedbackId |
| feedbackText           | Text | false    | request.body?.feedbackText             |

To access the api you can use the **REST** controller with the path **PATCH /aimoderationfeedbacks/:aiModerationFeedbackId**

```js
axios({
  method: "PATCH",
  url: `/aimoderationfeedbacks/${aiModerationFeedbackId}`,
  data: {
    feedbackText: "Text",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationFeedback`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationFeedback",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "aiModerationFeedback": { "id": "ID", "isActive": true }
}
```

### Route: deleteAiModerationFeedback

_Route Definition_ : Soft-delete a feedback action.

_Route Type_ : delete

_Default access route_ : _DELETE_ `/aimoderationfeedbacks/:aiModerationFeedbackId`

#### Parameters

The deleteAiModerationFeedback api has got 1 parameter

| Parameter              | Type | Required | Population                             |
| ---------------------- | ---- | -------- | -------------------------------------- |
| aiModerationFeedbackId | ID   | true     | request.params?.aiModerationFeedbackId |

To access the api you can use the **REST** controller with the path **DELETE /aimoderationfeedbacks/:aiModerationFeedbackId**

```js
axios({
  method: "DELETE",
  url: `/aimoderationfeedbacks/${aiModerationFeedbackId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationFeedback`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationFeedback",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "aiModerationFeedback": { "id": "ID", "isActive": false }
}
```

### Route: listAiModerationFeedback

_Route Definition_ : List all feedback actions on moderation tasks by task/user/type.

_Route Type_ : getList

_Default access route_ : _GET_ `/aimoderationfeedback`

The listAiModerationFeedback api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /aimoderationfeedback**

```js
axios({
  method: "GET",
  url: "/aimoderationfeedback",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`aiModerationFeedbacks`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "aiModerationFeedbacks",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "aiModerationFeedbacks": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Authentication Specific Routes

### Common Routes

### Route: currentuser

_Route Definition_: Retrieves the currently authenticated user's session information.

_Route Type_: sessionInfo

_Access Route_: `GET /currentuser`

#### Parameters

This route does **not** require any request parameters.

#### Behavior

- Returns the authenticated session object associated with the current access token.
- If no valid session exists, responds with a 401 Unauthorized.

```js
// Sample GET /currentuser call
axios.get("/currentuser", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**
Returns the session object, including user-related data and token information.

```
{
  "sessionId": "9cf23fa8-07d4-4e7c-80a6-ec6d6ac96bb9",
  "userId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
  "email": "user@example.com",
  "fullname": "John Doe",
  "roleId": "user",
  "tenantId": "abc123",
  "accessToken": "jwt-token-string",
  ...
}
```

**Error Response**
**401 Unauthorized:** No active session found.

```
{
  "status": "ERR",
  "message": "No login found"
}
```

**Notes**

- This route is typically used by frontend or mobile applications to fetch the current session state after login.
- The returned session includes key user identity fields, tenant information (if applicable), and the access token for further authenticated requests.
- Always ensure a valid access token is provided in the request to retrieve the session.

### Route: permissions

`*Route Definition*`: Retrieves all effective permission records assigned to the currently authenticated user.

`*Route Type*`: permissionFetch

_Access Route_: `GET /permissions`

#### Parameters

This route does **not** require any request parameters.

#### Behavior

- Fetches all active permission records (`givenPermissions` entries) associated with the current user session.
- Returns a full array of permission objects.
- Requires a valid session (`access token`) to be available.

```js
// Sample GET /permissions call
axios.get("/permissions", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**

Returns an array of permission objects.

```json
[
  {
    "id": "perm1",
    "permissionName": "adminPanel.access",
    "roleId": "admin",
    "subjectUserId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
    "subjectUserGroupId": null,
    "objectId": null,
    "canDo": true,
    "tenantCodename": "store123"
  },
  {
    "id": "perm2",
    "permissionName": "orders.manage",
    "roleId": null,
    "subjectUserId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
    "subjectUserGroupId": null,
    "objectId": null,
    "canDo": true,
    "tenantCodename": "store123"
  }
]
```

Each object reflects a single permission grant, aligned with the givenPermissions model:

- `**permissionName**`: The permission the user has.
- `**roleId**`: If the permission was granted through a role. -` **subjectUserId**`: If directly granted to the user.
- `**subjectUserGroupId**`: If granted through a group.
- `**objectId**`: If tied to a specific object (OBAC).
- `**canDo**`: True or false flag to represent if permission is active or restricted.

**Error Responses**

- **401 Unauthorized**: No active session found.

```json
{
  "status": "ERR",
  "message": "No login found"
}
```

- **500 Internal Server Error**: Unexpected error fetching permissions.

**Notes**

- The /permissions route is available across all backend services generated by Mindbricks, not just the auth service.
- Auth service: Fetches permissions freshly from the live database (givenPermissions table).
- Other services: Typically use a cached or projected view of permissions stored in a common ElasticSearch store, optimized for faster authorization checks.

> **Tip**:
> Applications can cache permission results client-side or server-side, but should occasionally refresh by calling this endpoint, especially after login or permission-changing operations.

### Route: permissions/:permissionName

_Route Definition_: Checks whether the current user has access to a specific permission, and provides a list of scoped object exceptions or inclusions.

_Route Type_: permissionScopeCheck

_Access Route_: `GET /permissions/:permissionName`

#### Parameters

| Parameter      | Type   | Required | Population                      |
| -------------- | ------ | -------- | ------------------------------- |
| permissionName | String | Yes      | `request.params.permissionName` |

#### Behavior

- Evaluates whether the current user **has access** to the given `permissionName`.
- Returns a structured object indicating:
  - Whether the permission is generally granted (`canDo`)
  - Which object IDs are explicitly included or excluded from access (`exceptions`)
- Requires a valid session (`access token`).

```js
// Sample GET /permissions/orders.manage
axios.get("/permissions/orders.manage", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**

```json
{
  "canDo": true,
  "exceptions": [
    "a1f2e3d4-xxxx-yyyy-zzzz-object1",
    "b2c3d4e5-xxxx-yyyy-zzzz-object2"
  ]
}
```

- If `canDo` is `true`, the user generally has the permission, but not for the objects listed in `exceptions` (i.e., restrictions).
- If `canDo` is `false`, the user does not have the permission by default — but only for the objects in `exceptions`, they do have permission (i.e., selective overrides).
- The exceptions array contains valid **UUID strings**, each corresponding to an object ID (typically from the data model targeted by the permission).

## Copyright

All sources, documents and other digital materials are copyright of .

## About Us

For more information please visit our website: .

.
.
