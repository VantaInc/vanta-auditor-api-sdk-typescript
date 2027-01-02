# InformationRequestEvidenceUnion

Union type representing the different forms of evidence content.
The specific type is determined by the `evidenceType` field in InformationRequestEvidence.


## Supported Types

### `components.UploadedDocumentEvidence`

```typescript
const value: components.UploadedDocumentEvidence = {
  id: "<id>",
  mimeType: "<value>",
  url: "https://enchanting-cork.net",
};
```

### `components.LinkEvidence`

```typescript
const value: components.LinkEvidence = {
  title: "<value>",
  url: "https://smug-affect.net",
};
```

### `components.ObservationEvidence`

```typescript
const value: components.ObservationEvidence = {
  observationDetails: "<value>",
};
```

### `components.VantaDocumentEvidence`

```typescript
const value: components.VantaDocumentEvidence = {
  title: "<value>",
  documentVersionId: "<id>",
  file: {
    type: "uploaded",
    id: "<id>",
    mimeType: "<value>",
    url: "https://phony-thorn.com/",
  },
};
```

### `components.VantaPolicyEvidence`

```typescript
const value: components.VantaPolicyEvidence = {
  title: "<value>",
  policyId: "<id>",
  policyVersionId: "<id>",
  policyVersionFileId: "<id>",
  file: {
    effectiveOrCreationDate: new Date("2025-03-08T03:01:51.052Z"),
    locale: "zh",
    url: "https://exotic-ferret.com/",
    mimeType: "<value>",
    id: "<id>",
  },
};
```

### `components.VantaTestEvidence`

```typescript
const value: components.VantaTestEvidence = {
  title: "<value>",
  testId: "<id>",
  snapshotId: "<id>",
  testRunStatus: "DISABLED",
  executedAt: new Date("2026-07-06T15:30:06.669Z"),
  fileType: "API_REQUESTS",
  file: {
    mimeType: "<value>",
    url: "https://yearly-flood.name",
  },
};
```

### `components.VantaTestSnapshotEvidence`

```typescript
const value: components.VantaTestSnapshotEvidence = {
  snapshotId: "<id>",
  testId: "<id>",
  testRunId: "<id>",
  testRunTitle: "<value>",
  testRunStatus: "FAIL",
  testRunExecutedAt: new Date("2026-06-17T17:21:51.878Z"),
};
```

