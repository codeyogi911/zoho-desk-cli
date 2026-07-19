# Field

Source: [`v1.0/Field.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/Field.json) @ `master`

### GET `/api/v1/organizationFields/{fieldId}`

**Get Field**

This API get a field

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fieldId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/organizationFields/{fieldId}`

**Update Field**

This API edits a field

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fieldId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body** — one of:

<details><summary><code>textFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Text |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>integerFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Number |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>percentFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Percent |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>decimalFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `decimalPlaces` | string\|integer (nullable) | **yes** | — |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Decimal |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>currencyFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `decimalPlaces` | string\|integer (nullable) | **yes** | — |
| `roundingOption` | string (nullable) | no | maxLength 100; enum: roundOff, roundDown, roundUp, normal |
| `roundingPrecision` | string\|integer (nullable) | no | — |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Currency |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>dateFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Date |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>dateTimeFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: DateTime |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>emailFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Email |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>phoneFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Phone |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>pickListFieldRequestJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Picklist |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>urlFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: URL |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>textAreaFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Textarea |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>booleanFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `defaultValue` | string (nullable) | no | maxLength 100; enum: true, false |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Boolean |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>multiPickListFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Multiselect |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>largeTextFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: LargeText |
| `properties` | $ref | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>


### GET `/api/v1/organizationFields/{fieldId}/permissions`

**Get Field Permissions**

This API get a field permissions for all the profiles

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fieldId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |


### PATCH `/api/v1/organizationFields/{fieldId}/permissions`

**Update Field Permissions**

This API update field permissions

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `fieldId` | path | **yes** | — |
| _(1 cross-file ref not inlined)_ | | | |

**Request body**

| field | type | required | notes |
|---|---|---|---|
| `profiles` | $ref | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.


### GET `/api/v1/customFieldCount`

**Get Custom Field Count**

This API returns the custom field count allowed and available in a module.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | the module name with in which search to be done. Value may be tickets, contacts , accounts ,tasks , timeEntry,products, contracts |
| _(1 cross-file ref not inlined)_ | | | |


### GET `/api/v1/organizationFields`

**Get Fields**

This API fetches fields in a module

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | the module name with in which search to be done. Value may be tickets, contacts , accounts ,tasks , timeEntry,products, contracts |
| `departmentId` | query | no | ID of the department in which the layouts are configured |
| _(1 cross-file ref not inlined)_ | | | |


### POST `/api/v1/organizationFields`

**Create Field**

This API creates a field

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `module` | query | **yes** | the module name with in which search to be done. Value may be tickets, contacts , accounts ,tasks , timeEntry,products, contracts |
| _(1 cross-file ref not inlined)_ | | | |

**Request body** — one of:

<details><summary><code>textFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Text |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>integerFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Number |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>percentFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Percent |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>decimalFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `decimalPlaces` | string\|integer (nullable) | **yes** | — |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Decimal |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>currencyFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `decimalPlaces` | string\|integer (nullable) | **yes** | — |
| `roundingOption` | string (nullable) | no | maxLength 100; enum: roundOff, roundDown, roundUp, normal |
| `roundingPrecision` | string\|integer (nullable) | no | — |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Currency |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>dateFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Date |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>dateTimeFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: DateTime |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>emailFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Email |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>phoneFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Phone |
| `maxLength` | string\|integer (nullable) | **yes** | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>pickListFieldRequestJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Picklist |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>urlFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: URL |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>textAreaFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Textarea |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>booleanFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `defaultValue` | string (nullable) | no | maxLength 100; enum: true, false |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Boolean |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>multiPickListFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: Multiselect |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

<details><summary><code>largeTextFieldJson</code></summary>

| field | type | required | notes |
|---|---|---|---|
| `displayLabel` | string (nullable) | **yes** | maxLength 200 |
| `isTrackLastActivityTime` | boolean (nullable) | no | maxLength 100 |
| `type` | string (nullable) | **yes** | maxLength 100; enum: LargeText |
| `properties` | $ref | no | — |

> `additionalProperties: false` — **any unknown key fails the whole request** with `422 An extra parameter 'x' is found`. Do not send fields that are not listed above.

</details>

