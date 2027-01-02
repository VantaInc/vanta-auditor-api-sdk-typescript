# DeactivateMetadata

Metadata for the deactivation of the vulnerability.

## Example Usage

```typescript
import { DeactivateMetadata } from "vanta-auditor-api-sdk/models/components";

let value: DeactivateMetadata = {
  isVulnDeactivatedIndefinitely: true,
  deactivatedUntilDate: new Date("2027-07-13T14:28:54.746Z"),
  deactivationReason: "<value>",
  deactivatedOnDate: new Date("2025-01-23T18:45:17.701Z"),
  deactivatedBy: "<value>",
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `isVulnDeactivatedIndefinitely`                                                               | *boolean*                                                                                     | :heavy_check_mark:                                                                            | Whether the vulnerability is deactivated indefinitely.                                        |
| `deactivatedUntilDate`                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | Date when the vulnerability will be reactivated.                                              |
| `deactivationReason`                                                                          | *string*                                                                                      | :heavy_check_mark:                                                                            | Reason for deactivating the vulnerability.                                                    |
| `deactivatedOnDate`                                                                           | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | Date when the vulnerability was deactivated.                                                  |
| `deactivatedBy`                                                                               | *string*                                                                                      | :heavy_check_mark:                                                                            | Identifier of the user who deactivated the vulnerability.                                     |