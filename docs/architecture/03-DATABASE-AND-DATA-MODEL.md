
# COGNIX AI
## Database and Data Model Architecture

**Document ID:** COGNIX-ARCH-003
**Version:** 1.0
**Status:** Proposed Database Baseline
**Master Blueprint:** Version 2.0
**Related Documents:**
- 01-HIGH-LEVEL-ARCHITECTURE.md
- 02-COMPONENT-ARCHITECTURE.md

**Last Updated:** December 2026

---

## 1. Purpose

This document defines the database architecture and logical data models for COGNIX AI.

The initial database platform will be Firebase Cloud Firestore.

The database must support:

- User accounts and preferences.
- Conversations and messages.
- Personal Intelligence Profiles.
- User knowledge and documents.
- Goals and projects.
- Career and job-search activities.
- Personalized news.
- Important dates and reminders.
- Learning and productivity activities.
- Notifications.
- Authorized automation.
- Platform operations and audit records.

The design must be modular, secure, scalable and cost-conscious.

This document defines the intended data structure. Actual Firestore collections, indexes and security rules must be implemented and tested separately.

---

## 2. Database Design Principles

The database must follow these principles:

1. Every user's private data must be isolated.
2. Authentication identity must be verified before accessing protected data.
3. Data must be organized by purpose and ownership.
4. Frequently accessed data should have efficient query patterns.
5. Large documents and files must not be stored unnecessarily inside Firestore documents.
6. Personal information must be collected only when necessary.
7. Users must be able to view, correct and delete their information.
8. Personal Intelligence Profile data must remain user-controlled.
9. AI-generated information must be distinguishable from user-confirmed information.
10. Important operations must support appropriate audit records.
11. The design must avoid unnecessary database reads and writes.
12. The system must support future database or storage migration where practical.

---

## 3. Initial Database Technology

### Primary database

Firebase Cloud Firestore.

Responsibilities:

- Structured application data.
- User profile records.
- Conversations and messages.
- Personal Intelligence Profile.
- Goals and projects.
- Preferences.
- Notifications.
- Task records.
- Operational metadata.

### File storage

Firebase Storage.

Responsibilities:

- Uploaded documents.
- Images.
- Audio files.
- Video files.
- Other permitted user attachments.

Firestore stores file metadata and references rather than the full contents of large files.

### Authentication

Firebase Authentication.

Responsibilities:

- User sign-in.
- Account identity.
- Authentication state.
- Supported authentication providers.

The authenticated Firebase UID is the primary ownership reference for user data.

---

## 4. Proposed Firestore Collection Structure

Initial logical structure:

```text
firestore-root/
│
├── users/
│   └── {uid}/
│       ├── profile/
│       ├── preferences/
│       ├── privacy/
│       ├── conversations/
│       │   └── {conversationId}/
│       │       └── messages/
│       │           └── {messageId}/
│       │
│       ├── intelligenceProfile/
│       │   └── {sectionId}/
│       │
│       ├── knowledge/
│       │   └── {knowledgeId}/
│       │
│       ├── files/
│       │   └── {fileId}/
│       │
│       ├── goals/
│       │   └── {goalId}/
│       │
│       ├── projects/
│       │   └── {projectId}/
│       │
│       ├── career/
│       │   └── {recordId}/
│       │
│       ├── interests/
│       │   └── {interestId}/
│       │
│       ├── reminders/
│       │   └── {reminderId}/
│       │
│       ├── notifications/
│       │   └── {notificationId}/
│       │
│       ├── newsPreferences/
│       │   └── {preferenceId}/
│       │
│       ├── learning/
│       │   └── {recordId}/
│       │
│       ├── automation/
│       │   └── {taskId}/
│       │
│       └── consents/
│           └── {consentId}/
│
└── platform/
    ├── engineRegistry/
    ├── modelRegistry/
    ├── systemConfiguration/
    └── operationalRecords/
```

Important:

- This is a logical design, not a command to create every collection immediately.
- Firestore subcollections are created as documents are written.
- Platform-wide collections must be protected from ordinary user writes.
- Sensitive operational records must only be accessible through authorized server-side services.

---

## 5. User Account Data Model

Path:

`users/{uid}`

Purpose:

Store minimal account-related application information.

Example:

```json
{
  "uid": "authenticated-user-id",
  "displayName": "User Display Name",
  "email": "user@example.com",
  "accountStatus": "active",
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

Rules:

- The UID must match the authenticated Firebase identity.
- Authentication credentials must remain managed by Firebase Authentication.
- Do not store passwords in Firestore.
- Email visibility must respect privacy settings.
- Do not duplicate unnecessary sensitive authentication information.

---

## 6. User Preferences Data Model

Path:

`users/{uid}/preferences/general`

Purpose:

Store application preferences.

Example:

```json
{
  "theme": "dark",
  "accentColor": "#00BFFF",
  "language": "en",
  "timezone": "Asia/Kolkata",
  "notificationPreferences": {
    "email": false,
    "push": false,
    "inApp": true
  },
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

The user must be able to change these preferences.

Notification channels must only be used when properly configured and authorized.

---

## 7. Conversation Data Model

Conversation path:

`users/{uid}/conversations/{conversationId}`

Message path:

`users/{uid}/conversations/{conversationId}/messages/{messageId}`

### Conversation document

Example:

```json
{
  "title": "Software Engineering Career Plan",
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "lastMessageAt": "SERVER_TIMESTAMP",
  "messageCount": 0,
  "status": "active",
  "schemaVersion": 1
}
```

### Message document

Example:

```json
{
  "role": "user",
  "content": "Help me prepare for a software engineering interview.",
  "createdAt": "SERVER_TIMESTAMP",
  "attachments": [],
  "metadata": {
    "engineId": null,
    "modelProvider": null
  },
  "schemaVersion": 1
}
```

Assistant messages may include appropriate source references, limitations and execution metadata.

Rules:

- Every conversation belongs to one user.
- Messages inherit ownership from their conversation path.
- Messages must not be exposed to other users.
- Large attachments must be stored separately.
- Deletion must account for messages and their subcollections.
- Retention and export controls must be considered.

---

## 8. Personal Intelligence Profile Data Model

The Personal Intelligence Profile is a core platform capability.

Path:

`users/{uid}/intelligenceProfile/{sectionId}`

Recommended initial sections:

```text
intelligenceProfile/
├── interests
├── preferences
├── skills
├── education
├── professionalGoals
├── learningPreferences
├── personalProjects
├── importantDates
├── communicationPreferences
└── routines
```

Example profile section:

```json
{
  "sectionId": "interests",
  "items": [
    {
      "id": "interest-001",
      "value": "Technology",
      "source": "user_provided",
      "status": "confirmed",
      "createdAt": "SERVER_TIMESTAMP",
      "updatedAt": "SERVER_TIMESTAMP"
    }
  ],
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

Required profile information principles:

- Distinguish user-provided information from AI-generated suggestions.
- Record confirmation status where appropriate.
- Do not treat an AI inference as a user-confirmed fact.
- Avoid collecting sensitive information without appropriate consent.
- Support correction and deletion.
- Support purpose-based access.
- Do not make the entire profile available to every engine by default.

The exact fields must be refined before implementation.

---

## 9. Knowledge Data Model

Path:

`users/{uid}/knowledge/{knowledgeId}`

Purpose:

Store references to information the user chooses to save.

Example:

```json
{
  "title": "Artificial Intelligence Research Notes",
  "description": "User-approved research collection",
  "contentType": "document",
  "storagePath": null,
  "sourceUrl": null,
  "sourceType": "user_uploaded",
  "verificationStatus": "unverified",
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

Knowledge status should distinguish:

- Unverified.
- Reviewed.
- User confirmed.
- Archived.

A saved document must not automatically be treated as verified information.

---

## 10. File Metadata Data Model

Path:

`users/{uid}/files/{fileId}`

Example:

```json
{
  "fileName": "research-notes.pdf",
  "contentType": "application/pdf",
  "storagePath": "users/uid/files/file-id",
  "fileSize": 0,
  "uploadedAt": "SERVER_TIMESTAMP",
  "processingStatus": "pending",
  "schemaVersion": 1
}
```

Rules:

- File ownership must be verified.
- Storage access must follow authentication and authorization.
- File type and size must be validated.
- Uploaded files must not be treated as trusted instructions.
- File deletion must include the corresponding storage object where appropriate.
- Processing must use authorized backend services.

---

## 11. Goals and Projects Data Model

Goals path:

`users/{uid}/goals/{goalId}`

Example:

```json
{
  "title": "Learn Full-Stack Development",
  "description": "Build practical software development skills",
  "status": "active",
  "priority": "medium",
  "targetDate": null,
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

Projects path:

`users/{uid}/projects/{projectId}`

Example:

```json
{
  "name": "Personal Learning Project",
  "description": "Project description",
  "status": "active",
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

Goals and projects must support user control, progress tracking and future task-planning integration.

---

## 12. Career and Job Search Data Model

Path:

`users/{uid}/career/{recordId}`

Possible record types:

- Career preferences.
- Job search criteria.
- Saved job references.
- Applications.
- Interview preparation.
- Skill-gap analysis.

Example:

```json
{
  "recordType": "job_preference",
  "targetRole": "Software Engineer",
  "preferredLocations": [],
  "employmentType": [],
  "status": "active",
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

Job information retrieved from external sources must include appropriate source references and retrieval dates.

The system must not claim an application was submitted unless submission was actually completed and verified.

---

## 13. Interests and Personalized News Data Model

Interests path:

`users/{uid}/interests/{interestId}`

News preferences path:

`users/{uid}/newsPreferences/{preferenceId}`

Example:

```json
{
  "topic": "Artificial Intelligence",
  "frequency": "weekly",
  "enabled": true,
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

These records will support:

- Daily personalized news.
- Weekly personalized news.
- Industry news tracking.
- Weekly industry change summaries.
- User-selected topic monitoring.

The platform must respect user-selected topics, frequency and notification preferences.

News results should preserve source references and publication dates.

---

## 14. Reminders and Important Dates Data Model

Path:

`users/{uid}/reminders/{reminderId}`

Example:

```json
{
  "title": "Birthday Reminder",
  "reminderType": "birthday",
  "eventDate": "YYYY-MM-DD",
  "timezone": "Asia/Kolkata",
  "enabled": true,
  "advanceNoticeDays": [7, 1],
  "status": "active",
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

Requirements:

- Support recurring reminders.
- Support advance notifications.
- Respect user time zones.
- Allow reminders to be edited, paused and deleted.
- Do not assume permission to access another person's personal information.

---

## 15. Notifications Data Model

Path:

`users/{uid}/notifications/{notificationId}`

Example:

```json
{
  "type": "reminder",
  "title": "Upcoming Reminder",
  "body": "You have an upcoming event.",
  "status": "unread",
  "createdAt": "SERVER_TIMESTAMP",
  "readAt": null,
  "schemaVersion": 1
}
```

Notification delivery must be separate from notification storage.

Possible delivery channels:

- In-app notifications.
- Push notifications.
- Email notifications.

Each channel requires suitable configuration and user permission.

---

## 16. Learning Data Model

Path:

`users/{uid}/learning/{recordId}`

Possible records:

- Learning goals.
- Study plans.
- Progress.
- Recommended books.
- Learning resources.
- Completed activities.

The system should distinguish recommendations from items the user has actually selected or completed.

---

## 17. Automation Data Model

Path:

`users/{uid}/automation/{taskId}`

Example:

```json
{
  "taskType": "scheduled_briefing",
  "description": "Prepare a weekly industry briefing",
  "autonomyLevel": 2,
  "status": "pending",
  "requiresApproval": false,
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP",
  "schemaVersion": 1
}
```

Automation records must support:

- Task ownership.
- User authorization.
- Approval state.
- Execution state.
- Scheduling information.
- Result references.
- Failure information.
- Cancellation.
- Audit references.

Sensitive actions must require explicit approval.

The backend must independently enforce permissions. A database field alone must never be considered sufficient authorization.

---

## 18. Consent and Privacy Data Model

Path:

`users/{uid}/consents/{consentId}`

Example:

```json
{
  "consentType": "external_integration",
  "purpose": "Access an approved external service",
  "status": "granted",
  "grantedAt": "SERVER_TIMESTAMP",
  "revokedAt": null,
  "schemaVersion": 1
}
```

Requirements:

- Record meaningful consent.
- Support consent withdrawal.
- Record the relevant purpose.
- Avoid storing unnecessary sensitive information.
- Enforce permission changes in application services.
- Maintain appropriate audit information.

Consent records must not be treated as permanent authorization when permission has been revoked.

---

## 19. Data Ownership and Access Control

The following rules must guide implementation:

1. User-owned records must be scoped to the authenticated UID.
2. Users must not read or modify another user's private records.
3. Platform-wide configuration must not be writable by ordinary users.
4. Privileged operations must use trusted backend services.
5. Server-side services must verify ownership before acting.
6. File access must be independently protected by Firebase Storage rules.
7. Security rules must deny access by default where no explicit permission exists.
8. Admin privileges must be restricted and auditable.

Firestore Security Rules and Firebase Storage Security Rules must be designed and tested before real user data is introduced.

---

## 20. Query and Index Planning

Important anticipated queries include:

- Retrieve a user's recent conversations.
- Retrieve messages for a conversation.
- Retrieve active goals.
- Retrieve upcoming reminders.
- Retrieve unread notifications.
- Retrieve enabled news preferences.
- Retrieve active automation tasks.
- Retrieve selected learning activities.

Required indexes must be determined from actual query definitions.

Avoid unnecessary indexes because they increase storage and maintenance overhead.

Use pagination for growing collections.

Avoid reading an entire conversation history when only recent messages are required.

---

## 21. Data Lifecycle and Deletion

COGNIX AI must support user data lifecycle operations.

Required capabilities:

- View and export appropriate user information.
- Correct profile information.
- Delete individual records.
- Delete uploaded files and associated metadata.
- Delete conversations and associated messages.
- Delete a user's Personal Intelligence Profile information.
- Delete an account and associated user data according to applicable retention requirements.

Deletion must account for nested Firestore subcollections and Firebase Storage objects.

Deleting a parent Firestore document alone does not automatically delete its subcollections.

Deletion workflows must be designed and verified before production use.

---

## 22. Data Validation and Versioning

All important data structures must support schema versioning.

Example:

```json
{
  "schemaVersion": 1,
  "createdAt": "SERVER_TIMESTAMP",
  "updatedAt": "SERVER_TIMESTAMP"
}
```

Requirements:

- Validate data before writing.
- Reject invalid or unexpected values.
- Avoid uncontrolled dynamic fields.
- Support safe schema migrations.
- Maintain compatibility where practical.
- Test migrations before applying them to production data.

Server timestamps should be generated by trusted backend operations.

---

## 23. Backup and Recovery

The database architecture must consider:

- Data export.
- Backup strategy.
- Recovery procedures.
- Storage recovery.
- Accidental deletion protection.
- Recovery testing.

Backup and export features must be evaluated for availability and possible charges before enabling them.

No paid backup service may be activated without explicit user approval.

---

## 24. Cost and Free-Tier Considerations

The initial design must minimize unnecessary:

- Database reads.
- Database writes.
- Stored data.
- File storage.
- Background processing.
- Scheduled operations.

Before enabling Firebase services or deployment features, verify their current free-tier limits and billing requirements.

No paid plan or billing activation without explicit approval.

The architecture must not assume that every Firebase service is permanently free.

---

## 25. Implementation Status

This document defines the proposed logical database architecture.

The following are not yet implemented merely by creating this document:

- Firestore collections.
- Database security rules.
- Storage security rules.
- Index configurations.
- Data validation.
- Account deletion workflows.
- Backup and recovery procedures.
- Personal Intelligence Profile storage.

These must be implemented and tested in separate development stages.

---

## 26. Next Architecture Documents

1. Personal Intelligence Profile Data and Permission Design.
2. Specialist Engine Interface Contracts.
3. Intelligence Orchestrator Workflow Specification.
4. Security, Privacy and Authorization Architecture.
5. Autonomy and Automation Safety Specification.
6. Development Roadmap and Implementation Backlog.

---

**Document Owner:** COGNIX AI Project
**Document ID:** COGNIX-ARCH-003
**Architecture Baseline:** Master Blueprint v2.0

**Guiding Principle:** One Platform. Multiple Intelligences. Infinite Possibilities.
