# PaginatedResponseInformationRequestResults

## Example Usage

```typescript
import { PaginatedResponseInformationRequestResults } from "vanta-auditor-api-sdk/models/components";

let value: PaginatedResponseInformationRequestResults = {
  data: [
    {
      id: "<id>",
      uniqueId: "<id>",
      additionalControlIds: [
        "<value 1>",
        "<value 2>",
      ],
      linkedControlIds: [
        "<value 1>",
        "<value 2>",
        "<value 3>",
      ],
      approvalStatus: "NEEDS_EVIDENCE",
      cadence: "ANNUALLY",
      frameworkCodes: [],
      segmentIds: [
        "<value 1>",
        "<value 2>",
      ],
      description:
        "outrun recklessly instead frenetically circa pretend tremendously",
      dueDate: new Date("2026-02-13T10:52:47.268Z"),
      evidenceCaptureDate: new Date("2025-01-16T05:44:58.763Z"),
      requestId: "<id>",
      requestType: "SAMPLE",
      title: "<value>",
      creationDate: new Date("2026-07-07T21:50:44.001Z"),
      modificationDate: new Date("2027-07-01T17:36:37.517Z"),
      deletionDate: new Date("2027-03-09T12:26:07.462Z"),
      ownerAssignment: {
        displayName: "Lexie_Labadie-Strosin36",
        id: "<id>",
        type: "team",
      },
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

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `data`                                                                           | [components.InformationRequest](../../models/components/informationrequest.md)[] | :heavy_check_mark:                                                               | N/A                                                                              |
| `pageInfo`                                                                       | [components.PageInfo](../../models/components/pageinfo.md)                       | :heavy_check_mark:                                                               | Provides information about the pagination of a dataset.                          |