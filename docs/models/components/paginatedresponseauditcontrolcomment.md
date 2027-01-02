# PaginatedResponseAuditControlComment

## Example Usage

```typescript
import { PaginatedResponseAuditControlComment } from "vanta-auditor-api-sdk/models/components";

let value: PaginatedResponseAuditControlComment = {
  results: {
    data: [
      {
        id: "<id>",
        text: "<value>",
        creationDate: new Date("2027-10-13T05:38:44.265Z"),
        modificationDate: null,
        deletionDate: new Date("2026-10-25T04:23:45.213Z"),
        email: null,
        authorName: "<value>",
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

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `results`                                                                                                                        | [components.PaginatedResponseAuditControlCommentResults](../../models/components/paginatedresponseauditcontrolcommentresults.md) | :heavy_check_mark:                                                                                                               | N/A                                                                                                                              |