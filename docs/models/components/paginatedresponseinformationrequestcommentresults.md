# PaginatedResponseInformationRequestCommentResults

## Example Usage

```typescript
import { PaginatedResponseInformationRequestCommentResults } from "vanta-auditor-api-sdk/models/components";

let value: PaginatedResponseInformationRequestCommentResults = {
  data: [
    {
      id: "<id>",
      text: "<value>",
      creationDate: new Date("2025-03-31T18:56:12.370Z"),
      modificationDate: null,
      deletionDate: new Date("2025-09-22T23:51:52.683Z"),
      email: "Gertrude_Kunze@gmail.com",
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

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `data`                                                                                         | [components.InformationRequestComment](../../models/components/informationrequestcomment.md)[] | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `pageInfo`                                                                                     | [components.PageInfo](../../models/components/pageinfo.md)                                     | :heavy_check_mark:                                                                             | Provides information about the pagination of a dataset.                                        |