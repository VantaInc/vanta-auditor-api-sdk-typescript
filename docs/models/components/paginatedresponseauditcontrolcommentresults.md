# PaginatedResponseAuditControlCommentResults

## Example Usage

```typescript
import { PaginatedResponseAuditControlCommentResults } from "vanta-auditor-api-sdk/models/components";

let value: PaginatedResponseAuditControlCommentResults = {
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
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `data`                                                                             | [components.AuditControlComment](../../models/components/auditcontrolcomment.md)[] | :heavy_check_mark:                                                                 | N/A                                                                                |
| `pageInfo`                                                                         | [components.PageInfo](../../models/components/pageinfo.md)                         | :heavy_check_mark:                                                                 | Provides information about the pagination of a dataset.                            |