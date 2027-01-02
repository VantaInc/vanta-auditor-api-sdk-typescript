# CreateCustomControlRequest

## Example Usage

```typescript
import { CreateCustomControlRequest } from "vanta-auditor-api-sdk/models/operations";

let value: CreateCustomControlRequest = {
  auditId: "<id>",
  createCustomControlInput: {
    externalId: "<id>",
    name: "<value>",
    description: "babushka especially boo happily on candid longingly quicker",
    effectiveDate: new Date("2027-09-26T23:44:24.100Z"),
    category: "MAINTENANCE",
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `auditId`                                                                                  | *string*                                                                                   | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `createCustomControlInput`                                                                 | [components.CreateCustomControlInput](../../models/components/createcustomcontrolinput.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |