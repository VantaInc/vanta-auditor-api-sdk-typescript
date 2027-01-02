# TasksSummary

The person's tasks summary, which aggregates their current status across
all of their relevant tasks.

## Example Usage

```typescript
import { TasksSummary } from "vanta-auditor-api-sdk/models/components";

let value: TasksSummary = {
  details: {
    completeTrainings: {
      taskType: "COMPLETE_TRAININGS",
      status: "COMPLETE",
      dueDate: new Date("2027-01-12T05:43:48.798Z"),
      completionDate: new Date("2025-03-10T19:30:07.522Z"),
      disabled: {
        date: new Date("2027-02-13T08:04:22.757Z"),
        reason: "<value>",
      },
      incompleteTrainings: [],
      completedTrainings: [
        {
          name: "<value>",
        },
      ],
    },
    acceptPolicies: {
      taskType: "ACCEPT_POLICIES",
      status: "NONE",
      dueDate: new Date("2027-02-04T01:36:21.586Z"),
      completionDate: new Date("2027-03-28T16:28:52.312Z"),
      disabled: {
        date: new Date("2025-01-30T02:47:38.596Z"),
        reason: "<value>",
      },
      unacceptedPolicies: [],
      acceptedPolicies: [],
    },
    completeCustomTasks: {
      taskType: "COMPLETE_CUSTOM_TASKS",
      status: "DUE_SOON",
      dueDate: new Date("2026-11-22T21:29:20.642Z"),
      completionDate: new Date("2026-01-09T04:48:24.514Z"),
      disabled: {
        date: new Date("2027-09-27T13:15:24.927Z"),
        reason: "<value>",
      },
      incompleteCustomTasks: [
        {
          name: "<value>",
        },
      ],
      completedCustomTasks: [],
    },
    completeOffboardingCustomTasks: {
      taskType: "COMPLETE_CUSTOM_OFFBOARDING_TASKS",
      status: "OVERDUE",
      dueDate: new Date("2025-04-20T19:15:00.635Z"),
      completionDate: new Date("2027-09-06T16:53:13.417Z"),
      disabled: {
        date: new Date("2026-11-18T11:01:04.959Z"),
        reason: "<value>",
      },
      incompleteCustomOffboardingTasks: [],
      completedCustomOffboardingTasks: [],
    },
    installDeviceMonitoring: {
      taskType: "INSTALL_DEVICE_MONITORING",
      status: "OVERDUE",
      dueDate: new Date("2026-07-06T22:03:09.523Z"),
      completionDate: new Date("2027-11-14T09:25:14.564Z"),
      disabled: {
        date: new Date("2025-08-20T01:41:10.381Z"),
        reason: "<value>",
      },
    },
    completeBackgroundChecks: {
      taskType: "COMPLETE_BACKGROUND_CHECKS",
      status: "COMPLETE",
      dueDate: new Date("2026-07-08T12:23:55.453Z"),
      completionDate: new Date("2027-09-02T23:14:33.982Z"),
      disabled: {
        date: new Date("2026-02-27T16:25:32.529Z"),
        reason: "<value>",
      },
    },
  },
  status: "PAUSED",
  dueDate: new Date("2027-02-15T02:30:32.310Z"),
  completionDate: new Date("2026-07-10T19:11:28.290Z"),
};
```

## Fields

| Field                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `details`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | [components.TaskSummaryDetails](../../models/components/tasksummarydetails.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | All detailed information about a person's tasks, split across task categories.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `status`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | [components.TasksSummaryStatus](../../models/components/taskssummarystatus.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | The overall status of a person's outstanding tasks:<br/>- NONE: There are no tasks.<br/>- DUE_SOON: At least one task is due soon.<br/>- OVERDUE: At least one task is overdue. Has a higher priority than DUE_SOON.<br/>- COMPLETE: All tasks are complete.<br/>- PAUSED: All tasks are paused.<br/>- OFFBOARDING_DUE_SOON: At least one offboarding task is due soon.<br/>- OFFBOARDING_OVERDUE: At least one offboarding task is overdue. Has a higher priority than OFFBOARDING_DUE_SOON.<br/>- OFFBOARDING_COMPLETE: All offboarding tasks are complete. |
| `dueDate`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                                                                                                                                                                                                                                                                                                                                                                                 | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | The due date of the person's earliest-due task.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `completionDate`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                                                                                                                                                                                                                                                                                                                                                                                                                                 | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | The date when person's tasks were completed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |