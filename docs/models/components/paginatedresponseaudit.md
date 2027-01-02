# PaginatedResponseAudit

## Example Usage

```typescript
import { PaginatedResponseAudit } from "vanta-auditor-api-sdk/models/components";

let value: PaginatedResponseAudit = {
  results: {
    data: [
      {
        id: "<id>",
        customerOrganizationName: "<value>",
        customerDisplayName: "<value>",
        customerOrganizationId: "<id>",
        auditStartDate: new Date("2027-01-11T19:20:20.308Z"),
        auditEndDate: new Date("2026-05-19T16:43:57.616Z"),
        earlyAccessStartsAt: new Date("2026-01-18T05:57:45.509Z"),
        framework: "<value>",
        displayName: "Constance_Grady88",
        allowAuditorEmails: [
          "<value 1>",
          "<value 2>",
        ],
        allowAllAuditors: true,
        deletionDate: new Date("2025-06-15T10:16:49.902Z"),
        creationDate: new Date("2027-04-14T15:55:14.072Z"),
        modificationDate: new Date("2027-05-17T04:20:32.225Z"),
        completionDate: new Date("2025-01-21T00:11:50.712Z"),
        auditFocus: "EXTERNAL",
        auditView: "CONTROLLED",
        irlGenerationStatus: "RUNNING",
        segments: [],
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

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `results`                                                | [components.Results](../../models/components/results.md) | :heavy_check_mark:                                       | N/A                                                      |