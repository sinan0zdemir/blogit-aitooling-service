# EVENT GUIDE

## blogit-aitooling-service

Provides centralized AI workflows for moderation (manual and automatic), article/domain categorization, and translation/localization. Integrates with multiple AI agents and exposes a lifecycle for all moderation, categorization, and translation requests, including status, outcomes, escalations, and human feedback.

## Architectural Design Credit and Contact Information

The architectural design of this microservice is credited to . For inquiries, feedback, or further information regarding the architecture, please direct your communication to:

Email:

We encourage open communication and welcome any questions or discussions related to the architectural aspects of this microservice.

# Documentation Scope

Welcome to the official documentation for the `AiTooling` Service Event descriptions. This guide is dedicated to detailing how to subscribe to and listen for state changes within the `AiTooling` Service, offering an exclusive focus on event subscription mechanisms.

**Intended Audience**

This documentation is aimed at developers and integrators looking to monitor `AiTooling` Service state changes. It is especially relevant for those wishing to implement or enhance business logic based on interactions with `AiTooling` objects.

**Overview**

This section provides detailed instructions on monitoring service events, covering payload structures and demonstrating typical use cases through examples.

# Authentication and Authorization

Access to the `AiTooling` service's events is facilitated through the project's Kafka server, which is not accessible to the public. Subscription to a Kafka topic requires being on the same network and possessing valid Kafka user credentials. This document presupposes that readers have existing access to the Kafka server.

Additionally, the service offers a public subscription option via REST for real-time data management in frontend applications, secured through REST API authentication and authorization mechanisms. To subscribe to service events via the REST API, please consult the Realtime REST API Guide.

# Database Events

Database events are triggered at the database layer, automatically and atomically, in response to any modifications at the data level. These events serve to notify subscribers about the creation, update, or deletion of objects within the database, distinct from any overarching business logic.

Listening to database events is particularly beneficial for those focused on tracking changes at the database level. A typical use case for subscribing to database events is to replicate the data store of one service within another service's scope, ensuring data consistency and syncronization across services.

For example, while a business operation such as "approve membership" might generate a high-level business event like `membership-approved`, the underlying database changes could involve multiple state updates to different entities. These might be published as separate events, such as `dbevent-member-updated` and `dbevent-user-updated`, reflecting the granular changes at the database level.

Such detailed eventing provides a robust foundation for building responsive, data-driven applications, enabling fine-grained observability and reaction to the dynamics of the data landscape. It also facilitates the architectural pattern of event sourcing, where state changes are captured as a sequence of events, allowing for high-fidelity data replication and history replay for analytical or auditing purposes.

## DbEvent aiModerationTask-created

**Event topic**: `blogit-aitooling-service-dbevent-aimoderationtask-created`

This event is triggered upon the creation of a `aiModerationTask` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "moderationType": "Enum",
  "moderationType_": "String",
  "moderationStatus": "Enum",
  "moderationStatus_": "String",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "inputText": "Text",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "moderationResult": "Object",
  "flaggedForEscalation": "Boolean",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent aiModerationTask-updated

**Event topic**: `blogit-aitooling-service-dbevent-aimoderationtask-updated`

Activation of this event follows the update of a `aiModerationTask` data object. The payload contains the updated information under the `aiModerationTask` attribute, along with the original data prior to update, labeled as `old_aiModerationTask`.

**Event payload**:

```json
{
  "old_aiModerationTask": {
    "id": "ID",
    "_owner": "ID",
    "targetType": "Enum",
    "targetType_": "String",
    "targetId": "ID",
    "moderationType": "Enum",
    "moderationType_": "String",
    "moderationStatus": "Enum",
    "moderationStatus_": "String",
    "aiProvider": "Enum",
    "aiProvider_": "String",
    "aiModel": "String",
    "inputText": "Text",
    "aiRawRequest": "Object",
    "aiRawResponse": "Object",
    "moderationResult": "Object",
    "flaggedForEscalation": "Boolean",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "aiModerationTask": {
    "id": "ID",
    "_owner": "ID",
    "targetType": "Enum",
    "targetType_": "String",
    "targetId": "ID",
    "moderationType": "Enum",
    "moderationType_": "String",
    "moderationStatus": "Enum",
    "moderationStatus_": "String",
    "aiProvider": "Enum",
    "aiProvider_": "String",
    "aiModel": "String",
    "inputText": "Text",
    "aiRawRequest": "Object",
    "aiRawResponse": "Object",
    "moderationResult": "Object",
    "flaggedForEscalation": "Boolean",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent aiModerationTask-deleted

**Event topic**: `blogit-aitooling-service-dbevent-aimoderationtask-deleted`

This event announces the deletion of a `aiModerationTask` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "moderationType": "Enum",
  "moderationType_": "String",
  "moderationStatus": "Enum",
  "moderationStatus_": "String",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "inputText": "Text",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "moderationResult": "Object",
  "flaggedForEscalation": "Boolean",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent aiCategorizationTask-created

**Event topic**: `blogit-aitooling-service-dbevent-aicategorizationtask-created`

This event is triggered upon the creation of a `aiCategorizationTask` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "categorizationStatus": "Enum",
  "categorizationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "categoryResult": "Object",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent aiCategorizationTask-updated

**Event topic**: `blogit-aitooling-service-dbevent-aicategorizationtask-updated`

Activation of this event follows the update of a `aiCategorizationTask` data object. The payload contains the updated information under the `aiCategorizationTask` attribute, along with the original data prior to update, labeled as `old_aiCategorizationTask`.

**Event payload**:

```json
{
  "old_aiCategorizationTask": {
    "id": "ID",
    "_owner": "ID",
    "targetType": "Enum",
    "targetType_": "String",
    "targetId": "ID",
    "inputText": "Text",
    "aiProvider": "Enum",
    "aiProvider_": "String",
    "aiModel": "String",
    "categorizationStatus": "Enum",
    "categorizationStatus_": "String",
    "aiRawRequest": "Object",
    "aiRawResponse": "Object",
    "categoryResult": "Object",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "aiCategorizationTask": {
    "id": "ID",
    "_owner": "ID",
    "targetType": "Enum",
    "targetType_": "String",
    "targetId": "ID",
    "inputText": "Text",
    "aiProvider": "Enum",
    "aiProvider_": "String",
    "aiModel": "String",
    "categorizationStatus": "Enum",
    "categorizationStatus_": "String",
    "aiRawRequest": "Object",
    "aiRawResponse": "Object",
    "categoryResult": "Object",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent aiCategorizationTask-deleted

**Event topic**: `blogit-aitooling-service-dbevent-aicategorizationtask-deleted`

This event announces the deletion of a `aiCategorizationTask` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "categorizationStatus": "Enum",
  "categorizationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "categoryResult": "Object",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent aiTranslationTask-created

**Event topic**: `blogit-aitooling-service-dbevent-aitranslationtask-created`

This event is triggered upon the creation of a `aiTranslationTask` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "sourceLanguage": "String",
  "targetLanguage": "String",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "translationStatus": "Enum",
  "translationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "translatedText": "Text",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent aiTranslationTask-updated

**Event topic**: `blogit-aitooling-service-dbevent-aitranslationtask-updated`

Activation of this event follows the update of a `aiTranslationTask` data object. The payload contains the updated information under the `aiTranslationTask` attribute, along with the original data prior to update, labeled as `old_aiTranslationTask`.

**Event payload**:

```json
{
  "old_aiTranslationTask": {
    "id": "ID",
    "_owner": "ID",
    "targetType": "Enum",
    "targetType_": "String",
    "targetId": "ID",
    "sourceLanguage": "String",
    "targetLanguage": "String",
    "inputText": "Text",
    "aiProvider": "Enum",
    "aiProvider_": "String",
    "aiModel": "String",
    "translationStatus": "Enum",
    "translationStatus_": "String",
    "aiRawRequest": "Object",
    "aiRawResponse": "Object",
    "translatedText": "Text",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "aiTranslationTask": {
    "id": "ID",
    "_owner": "ID",
    "targetType": "Enum",
    "targetType_": "String",
    "targetId": "ID",
    "sourceLanguage": "String",
    "targetLanguage": "String",
    "inputText": "Text",
    "aiProvider": "Enum",
    "aiProvider_": "String",
    "aiModel": "String",
    "translationStatus": "Enum",
    "translationStatus_": "String",
    "aiRawRequest": "Object",
    "aiRawResponse": "Object",
    "translatedText": "Text",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent aiTranslationTask-deleted

**Event topic**: `blogit-aitooling-service-dbevent-aitranslationtask-deleted`

This event announces the deletion of a `aiTranslationTask` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "sourceLanguage": "String",
  "targetLanguage": "String",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "translationStatus": "Enum",
  "translationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "translatedText": "Text",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent aiModerationFeedback-created

**Event topic**: `blogit-aitooling-service-dbevent-aimoderationfeedback-created`

This event is triggered upon the creation of a `aiModerationFeedback` data object in the database. The event payload encompasses the newly created data, encapsulated within the root of the paylod.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "moderationTaskId": "ID",
  "userId": "ID",
  "feedbackType": "Enum",
  "feedbackType_": "String",
  "feedbackText": "Text",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## DbEvent aiModerationFeedback-updated

**Event topic**: `blogit-aitooling-service-dbevent-aimoderationfeedback-updated`

Activation of this event follows the update of a `aiModerationFeedback` data object. The payload contains the updated information under the `aiModerationFeedback` attribute, along with the original data prior to update, labeled as `old_aiModerationFeedback`.

**Event payload**:

```json
{
  "old_aiModerationFeedback": {
    "id": "ID",
    "_owner": "ID",
    "moderationTaskId": "ID",
    "userId": "ID",
    "feedbackType": "Enum",
    "feedbackType_": "String",
    "feedbackText": "Text",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  },
  "aiModerationFeedback": {
    "id": "ID",
    "_owner": "ID",
    "moderationTaskId": "ID",
    "userId": "ID",
    "feedbackType": "Enum",
    "feedbackType_": "String",
    "feedbackText": "Text",
    "isActive": true,
    "recordVersion": "Integer",
    "createdAt": "Date",
    "updatedAt": "Date"
  }
}
```

## DbEvent aiModerationFeedback-deleted

**Event topic**: `blogit-aitooling-service-dbevent-aimoderationfeedback-deleted`

This event announces the deletion of a `aiModerationFeedback` data object, covering both hard deletions (permanent removal) and soft deletions (where the `isActive` attribute is set to false). Regardless of the deletion type, the event payload will present the data as it was immediately before deletion, highlighting an `isActive` status of false for soft deletions.

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "moderationTaskId": "ID",
  "userId": "ID",
  "feedbackType": "Enum",
  "feedbackType_": "String",
  "feedbackText": "Text",
  "isActive": false,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

# ElasticSearch Index Events

Within the `AiTooling` service, most data objects are mirrored in ElasticSearch indices, ensuring these indices remain syncronized with their database counterparts through creation, updates, and deletions. These indices serve dual purposes: they act as a data source for external services and furnish aggregated data tailored to enhance frontend user experiences. Consequently, an ElasticSearch index might encapsulate data in its original form or aggregate additional information from other data objects.

These aggregations can include both one-to-one and one-to-many relationships not only with database objects within the same service but also across different services. This capability allows developers to access comprehensive, aggregated data efficiently. By subscribing to ElasticSearch index events, developers are notified when an index is updated and can directly obtain the aggregated entity within the event payload, bypassing the need for separate ElasticSearch queries.

It's noteworthy that some services may augment another service's index by appending to the entity’s `extends` object. In such scenarios, an `*-extended` event will contain only the newly added data. Should you require the complete dataset, you would need to retrieve the full ElasticSearch index entity using the provided ID.

This approach to indexing and event handling facilitates a modular, interconnected architecture where services can seamlessly integrate and react to changes, enriching the overall data ecosystem and enabling more dynamic, responsive applications.

## Index Event aimoderationtask-created

**Event topic**: `elastic-index-blogit_aimoderationtask-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "moderationType": "Enum",
  "moderationType_": "String",
  "moderationStatus": "Enum",
  "moderationStatus_": "String",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "inputText": "Text",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "moderationResult": "Object",
  "flaggedForEscalation": "Boolean",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aimoderationtask-updated

**Event topic**: `elastic-index-blogit_aimoderationtask-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "moderationType": "Enum",
  "moderationType_": "String",
  "moderationStatus": "Enum",
  "moderationStatus_": "String",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "inputText": "Text",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "moderationResult": "Object",
  "flaggedForEscalation": "Boolean",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aimoderationtask-deleted

**Event topic**: `elastic-index-blogit_aimoderationtask-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "moderationType": "Enum",
  "moderationType_": "String",
  "moderationStatus": "Enum",
  "moderationStatus_": "String",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "inputText": "Text",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "moderationResult": "Object",
  "flaggedForEscalation": "Boolean",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aimoderationtask-extended

**Event topic**: `elastic-index-blogit_aimoderationtask-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Index Event aicategorizationtask-created

**Event topic**: `elastic-index-blogit_aicategorizationtask-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "categorizationStatus": "Enum",
  "categorizationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "categoryResult": "Object",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aicategorizationtask-updated

**Event topic**: `elastic-index-blogit_aicategorizationtask-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "categorizationStatus": "Enum",
  "categorizationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "categoryResult": "Object",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aicategorizationtask-deleted

**Event topic**: `elastic-index-blogit_aicategorizationtask-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "categorizationStatus": "Enum",
  "categorizationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "categoryResult": "Object",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aicategorizationtask-extended

**Event topic**: `elastic-index-blogit_aicategorizationtask-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Index Event aitranslationtask-created

**Event topic**: `elastic-index-blogit_aitranslationtask-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "sourceLanguage": "String",
  "targetLanguage": "String",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "translationStatus": "Enum",
  "translationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "translatedText": "Text",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aitranslationtask-updated

**Event topic**: `elastic-index-blogit_aitranslationtask-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "sourceLanguage": "String",
  "targetLanguage": "String",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "translationStatus": "Enum",
  "translationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "translatedText": "Text",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aitranslationtask-deleted

**Event topic**: `elastic-index-blogit_aitranslationtask-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "targetType": "Enum",
  "targetType_": "String",
  "targetId": "ID",
  "sourceLanguage": "String",
  "targetLanguage": "String",
  "inputText": "Text",
  "aiProvider": "Enum",
  "aiProvider_": "String",
  "aiModel": "String",
  "translationStatus": "Enum",
  "translationStatus_": "String",
  "aiRawRequest": "Object",
  "aiRawResponse": "Object",
  "translatedText": "Text",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aitranslationtask-extended

**Event topic**: `elastic-index-blogit_aitranslationtask-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

## Index Event aimoderationfeedback-created

**Event topic**: `elastic-index-blogit_aimoderationfeedback-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "moderationTaskId": "ID",
  "userId": "ID",
  "feedbackType": "Enum",
  "feedbackType_": "String",
  "feedbackText": "Text",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aimoderationfeedback-updated

**Event topic**: `elastic-index-blogit_aimoderationfeedback-created`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "moderationTaskId": "ID",
  "userId": "ID",
  "feedbackType": "Enum",
  "feedbackType_": "String",
  "feedbackText": "Text",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aimoderationfeedback-deleted

**Event topic**: `elastic-index-blogit_aimoderationfeedback-deleted`

**Event payload**:

```json
{
  "id": "ID",
  "_owner": "ID",
  "moderationTaskId": "ID",
  "userId": "ID",
  "feedbackType": "Enum",
  "feedbackType_": "String",
  "feedbackText": "Text",
  "isActive": true,
  "recordVersion": "Integer",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Index Event aimoderationfeedback-extended

**Event topic**: `elastic-index-blogit_aimoderationfeedback-extended`

**Event payload**:

```js
{
  id: id,
  extends: {
    [extendName]: "Object",
    [extendName + "_count"]: "Number",
  },
}
```

# Route Events

Route events are emitted following the successful execution of a route. While most routes perform CRUD (Create, Read, Update, Delete) operations on data objects, resulting in route events that closely resemble database events, there are distinctions worth noting. A single route execution might trigger multiple CRUD actions and ElasticSearch indexing operations. However, for those primarily concerned with the overarching business logic and its outcomes, listening to the consolidated route event, published once at the conclusion of the route's execution, is more pertinent.

Moreover, routes often deliver aggregated data beyond the primary database object, catering to specific client needs. For instance, creating a data object via a route might not only return the entity's data but also route-specific metrics, such as the executing user's permissions related to the entity. Alternatively, a route might automatically generate default child entities following the creation of a parent object. Consequently, the route event encapsulates a unified dataset encompassing both the parent and its children, in contrast to individual events triggered for each entity created. Therefore, subscribing to route events can offer a richer, more contextually relevant set of information aligned with business logic.

The payload of a route event mirrors the REST response JSON of the route, providing a direct and comprehensive reflection of the data and metadata communicated to the client. This ensures that subscribers to route events receive a payload that encapsulates both the primary data involved and any additional information deemed significant at the business level, facilitating a deeper understanding and integration of the service's functional outcomes.

# Copyright

All sources, documents and other digital materials are copyright of .

# About Us

For more information please visit our website: .

.
.
