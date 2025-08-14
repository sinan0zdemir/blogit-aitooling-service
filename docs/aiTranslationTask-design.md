# Service Design Specification - Object Design for aiTranslationTask

**blogit-aitooling-service** documentation

## Document Overview

This document outlines the object design for the `aiTranslationTask` model in our application. It includes details about the model's attributes, relationships, and any specific validation or business logic that applies.

## aiTranslationTask Data Object

### Object Overview

**Description:** A request/task to use AI translation/localization for an article, comment, or similar text object. Tracks input, output, language info, AI provider/model, and feedback/status.

This object represents a core data structure within the service and acts as the blueprint for database interaction, API generation, and business logic enforcement.
It is defined using the `ObjectSettings` pattern, which governs its behavior, access control, caching strategy, and integration points with other systems such as Stripe and Redis.

### Core Configuration

- **Soft Delete:** Enabled — Determines whether records are marked inactive (`isActive = false`) instead of being physically deleted.
- **Public Access:** No — If enabled, anonymous users may access this object’s data depending on route-level rules.

### Composite Indexes

- **translation_target_type_id**: [targetType, targetId]
  This composite index is defined to optimize query performance for complex queries involving multiple fields.

The index also defines a conflict resolution strategy for duplicate key violations.

When a new record would violate this composite index, the following action will be taken:

**On Duplicate**: `throwError`

An error will be thrown, preventing the insertion of conflicting data.

### Properties Schema

| Property            | Type   | Required | Description                                                                            |
| ------------------- | ------ | -------- | -------------------------------------------------------------------------------------- |
| `targetType`        | Enum   | Yes      | Content type being translated: 0=article, 1=comment, 2=domain.                         |
| `targetId`          | ID     | Yes      | ID of object being translated: articleId, commentId, domainId.                         |
| `sourceLanguage`    | String | No       | Language code of the original content (ISO 639-1, e.g. en, de, fr).                    |
| `targetLanguage`    | String | Yes      | Language code for translation output (ISO 639-1, e.g. en, de, fr).                     |
| `inputText`         | Text   | No       | Original text to translate.                                                            |
| `aiProvider`        | Enum   | Yes      | AI provider: 0=OpenAI, 1=Anthropic, 2=Google, 3=manual, 4=other                        |
| `aiModel`           | String | No       | Name/id of the model used.                                                             |
| `translationStatus` | Enum   | Yes      | Status: 0=queued, 1=running, 2=translated, 3=reviewed, 4=approved, 5=rejected, 6=error |
| `aiRawRequest`      | Object | No       | Raw AI API request.                                                                    |
| `aiRawResponse`     | Object | No       | Raw AI output.                                                                         |
| `translatedText`    | Text   | No       | Resulting translated content.                                                          |

- Required properties are mandatory for creating objects and must be provided in the request body if no default value is set.

### Constant Properties

`targetType` `targetId` `sourceLanguage` `targetLanguage` `inputText` `aiProvider` `aiModel` `aiRawRequest`

Constant properties are defined to be immutable after creation, meaning they cannot be updated or changed once set. They are typically used for properties that should remain constant throughout the object's lifecycle.
A property is set to be constant if the `Allow Update` option is set to `false`.

### Auto Update Properties

`translationStatus` `aiRawResponse` `translatedText`

An update crud route created with the option `Auto Params` enabled will automatically update these properties with the provided values in the request body.
If you want to update any property in your own business logic not by user input, you can set the `Allow Auto Update` option to false.
These properties will be added to the update route's body parameters and can be updated by the user if any value is provided in the request body.

### Enum Properties

Enum properties are defined with a set of allowed values, ensuring that only valid options can be assigned to them.
The enum options value will be stored as strings in the database,
but when a data object is created an addtional property with the same name plus an idx suffix will be created, which will hold the index of the selected enum option.
You can use the index property to sort by the enum value or when your enum options represent a sequence of values.

- **targetType**: [article, comment, domain]

- **aiProvider**: [openai, anthropic, google, manual, other]

- **translationStatus**: [queued, running, translated, reviewed, approved, rejected, error]

### Elastic Search Indexing

`targetType` `targetId` `sourceLanguage` `targetLanguage` `aiProvider` `aiModel` `translationStatus`

Properties that are indexed in Elastic Search will be searchable via the Elastic Search API.
While all properties are stored in the elastic search index of the data object, only those marked for Elastic Search indexing will be available for search queries.

### Database Indexing

`targetType` `targetId`

Properties that are indexed in the database will be optimized for query performance, allowing for faster data retrieval.
Make a property indexed in the database if you want to use it frequently in query filters or sorting.

### Relation Properties

`targetId`

Mindbricks supports relations between data objects, allowing you to define how objects are linked together.
You can define relations in the data object properties, which will be used to create foreign key constraints in the database.
For complex joins operations, Mindbricks supportsa BFF pattern, where you can view dynamic and static views based on Elastic Search Indexes.
Use db level relations for simple one-to-one or one-to-many relationships, and use BFF views for complex joins that require multiple data objects to be joined together.

- **targetId**: ID
  Relation to `article`.id

The target object is a sibling object, meaning that the relation is a many-to-one or one-to-one relationship from this object to the target.

On Delete: Set Null
Required: No

### Filter Properties

`targetType` `targetId` `sourceLanguage` `targetLanguage` `aiProvider` `aiModel` `translationStatus`

Filter properties are used to define parameters that can be used in query filters, allowing for dynamic data retrieval based on user input or predefined criteria.
These properties are automatically mapped as route parameters in the listing CRUD routes that have "Auto Params" enabled.

- **targetType**: Enum has a filter named `targetType`

- **targetId**: ID has a filter named `targetId`

- **sourceLanguage**: String has a filter named `sourceLanguage`

- **targetLanguage**: String has a filter named `targetLanguage`

- **aiProvider**: Enum has a filter named `aiProvider`

- **aiModel**: String has a filter named `aiModel`

- **translationStatus**: Enum has a filter named `translationStatus`
