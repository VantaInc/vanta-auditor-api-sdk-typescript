# PaginatedResponseInformationRequestEvidence

## Example Usage

```typescript
import { PaginatedResponseInformationRequestEvidence } from "vanta-auditor-api-sdk/models/components";

let value: PaginatedResponseInformationRequestEvidence = {
  results: {
    data: [
      {
        id: "<id>",
        evidenceType: "OBSERVATION",
        creationDate: new Date("2027-02-18T21:21:23.439Z"),
        modificationDate: new Date("2026-11-07T10:56:52.661Z"),
        capturedSegmentIds: [
          "<value 1>",
          "<value 2>",
          "<value 3>",
        ],
        evidence: {
          title: "<value>",
          url: "https://glittering-carboxyl.net",
        },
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

| Field                                                                                                                                          | Type                                                                                                                                           | Required                                                                                                                                       | Description                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `results`                                                                                                                                      | [components.PaginatedResponseInformationRequestEvidenceResults](../../models/components/paginatedresponseinformationrequestevidenceresults.md) | :heavy_check_mark:                                                                                                                             | N/A                                                                                                                                            |