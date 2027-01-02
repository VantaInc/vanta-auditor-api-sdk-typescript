# Person

## Example Usage

```typescript
import { Person } from "vanta-auditor-api-sdk/models/components";

let value: Person = {
  id: "<id>",
  userId: null,
  emailAddress: "Pablo74@yahoo.com",
  employment: {
    status: "FORMER",
    startDate: new Date("2026-07-05T20:22:57.223Z"),
    jobTitle: "District Response Facilitator",
    endDate: new Date("2027-06-04T17:35:28.009Z"),
  },
  leaveInfo: {
    startDate: new Date("2025-05-28T23:19:38.689Z"),
    endDate: new Date("2027-06-21T13:16:36.754Z"),
    status: "ACTIVE",
  },
  groupIds: [
    "<value 1>",
    "<value 2>",
  ],
  name: {
    first: "<value>",
    last: null,
    display: "<value>",
  },
  sources: {
    employment: {
      endDate: {
        integrationId: "<id>",
        resourceId: "<id>",
        type: "INTEGRATION",
      },
      startDate: {
        type: "SCIM",
      },
    },
    emailAddress: {
      integrationId: "<id>",
      resourceId: "<id>",
      type: "INTEGRATION",
    },
  },
  tasksSummary: {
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
    status: "OFFBOARDING_OVERDUE",
    dueDate: new Date("2025-08-21T00:23:28.124Z"),
    completionDate: new Date("2027-10-13T22:33:52.118Z"),
  },
};
```

## Fields

| Field                                                                                                                                        | Type                                                                                                                                         | Required                                                                                                                                     | Description                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                         | *string*                                                                                                                                     | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `userId`                                                                                                                                     | *string*                                                                                                                                     | :heavy_check_mark:                                                                                                                           | The ID of the Vanta user account associated with this person, if one exists.                                                                 |
| `emailAddress`                                                                                                                               | *string*                                                                                                                                     | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `employment`                                                                                                                                 | [components.Employment](../../models/components/employment.md)                                                                               | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `leaveInfo`                                                                                                                                  | [components.LeaveInfo](../../models/components/leaveinfo.md)                                                                                 | :heavy_check_mark:                                                                                                                           | If present, the user's active/upcoming leave. Empty if the user has no active/upcoming leave.                                                |
| `groupIds`                                                                                                                                   | *string*[]                                                                                                                                   | :heavy_check_mark:                                                                                                                           | The id of each group the user belongs to. This includes both manually created groups in Vanta and groups imported from an identity provider. |
| `name`                                                                                                                                       | [components.Name](../../models/components/name.md)                                                                                           | :heavy_check_mark:                                                                                                                           | N/A                                                                                                                                          |
| `sources`                                                                                                                                    | [components.Sources](../../models/components/sources.md)                                                                                     | :heavy_check_mark:                                                                                                                           | The sources of the person's information.                                                                                                     |
| `tasksSummary`                                                                                                                               | [components.TasksSummary](../../models/components/taskssummary.md)                                                                           | :heavy_check_mark:                                                                                                                           | The person's tasks summary, which aggregates their current status across<br/>all of their relevant tasks.                                    |