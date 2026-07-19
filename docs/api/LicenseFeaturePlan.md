# LicenseFeaturePlan

Source: [`v1.0/LicenseFeaturePlan.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/LicenseFeaturePlan.json) @ `master`

### GET `/api/v1/licenses/features`

**Get License Feature Information**

Fetches the list of all license features, with optional filters for active status and specific feature codes. Useful for retrieving their current availability (isAllowed) and usage limits. Returns either simple max values or detailed limit information based on the includeDetailedLimits parameter.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `featureCodes` | query | no | Comma-separated list of feature codes to retrieve information for. |
| `isAllowed` | query | no | Filter features based on their active status. |
| `includeDetailedLimits` | query | no | Flag to include detailed per-unit feature limits (max, free, add-on values) instead of only max values. |


### GET `/api/v1/licenses/features/{featureCode}/availability`

**Check License Availability**

Checks if a specific license feature is available, potentially for a given entity and item count.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `featureCode` | path | **yes** | The feature code to check availability for. |
| `entityId` | query | no | The ID of the entity (e.g., Department ID) for which to check availability. |
| `count` | query | no | The number of items for which the license is being checked. |
| `criteria` | query | no | Refine license availability check based on constraints |


### GET `/api/v1/licenses/plan`

**Get License Plan Information**

Retrieves details about the current license plan.

