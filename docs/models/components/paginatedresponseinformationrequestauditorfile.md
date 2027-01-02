# PaginatedResponseInformationRequestAuditorFile

## Example Usage

```typescript
import { PaginatedResponseInformationRequestAuditorFile } from "vanta-auditor-api-sdk/models/components";

let value: PaginatedResponseInformationRequestAuditorFile = {
  results: {
    data: [
      {
        id: "<id>",
        filename: "example.file",
        mimeType: "<value>",
        url: "https://burly-vibraphone.info",
        uploadedBy: {
          email: "Ike.Luettgen@yahoo.com",
          name: "<value>",
        },
        uploadedDate: new Date("2025-03-08T03:08:00.540Z"),
      },
    ],
    pageInfo: {
      endCursor: "<value>",
      hasNextPage: false,
      hasPreviousPage: true,
      startCursor: "<value>",
    },
  },
};
```

## Fields

| Field                                                                                                                                                | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `results`                                                                                                                                            | [components.PaginatedResponseInformationRequestAuditorFileResults](../../models/components/paginatedresponseinformationrequestauditorfileresults.md) | :heavy_check_mark:                                                                                                                                   | N/A                                                                                                                                                  |