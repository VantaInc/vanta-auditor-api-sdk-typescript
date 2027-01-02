# LeaveInfo

If present, the user's active/upcoming leave. Empty if the user has no active/upcoming leave.

## Example Usage

```typescript
import { LeaveInfo } from "vanta-auditor-api-sdk/models/components";

let value: LeaveInfo = {
  startDate: new Date("2027-10-12T12:59:00.095Z"),
  endDate: new Date("2025-05-27T03:27:28.955Z"),
  status: "ACTIVE",
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `startDate`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | The start of the person's leave.                                                              |
| `endDate`                                                                                     | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | The end of the person's leave. Null endDate implies indefinite leave.                         |
| `status`                                                                                      | [components.LeaveStatus](../../models/components/leavestatus.md)                              | :heavy_check_mark:                                                                            | User can be active or upcoming leave period                                                   |