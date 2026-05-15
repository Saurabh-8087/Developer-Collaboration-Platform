# Backend Structure - Developer Collaboration Platform

## Project Structure Overview

```
src/
├── app/
│   ├── controllers/
│   │   ├── userController.js          (existing)
│   │   ├── projectController.js       (NEW)
│   │   ├── taskController.js          (NEW)
│   │   ├── commentController.js       (NEW)
│   │   └── notificationController.js  (NEW)
│   │
│   ├── models/
│   │   ├── userModel.js               (existing)
│   │   ├── projectModel.js            (NEW)
│   │   ├── taskModel.js               (NEW)
│   │   ├── commentModel.js            (NEW)
│   │   └── notificationModel.js       (NEW)
│   │
│   ├── services/
│   │   ├── auth.service.js            (existing)
│   │   ├── projectService.js          (NEW)
│   │   ├── taskService.js             (NEW)
│   │   └── notificationService.js     (NEW)
│   │
│   └── middleware/
│       ├── validation/
│       │   ├── userValidate.js        (existing)
│       │   ├── projectValidate.js     (NEW)
│       │   ├── taskValidate.js        (NEW)
│       │   ├── commentValidate.js     (NEW)
│       │   └── notificationValidate.js (NEW)
│       └── auth/
│           └── auth.js                (existing)
│
├── routes/
│   ├── index.js                       (existing)
│   ├── userRoute.js                   (existing)
│   ├── projectRoute.js                (NEW)
│   ├── taskRoute.js                   (NEW)
│   ├── commentRoute.js                (NEW)
│   └── notificationRoute.js           (NEW)
│
├── config/
│   └── db.js                          (existing)
│
├── app.js                             (existing)
└── server.js                          (existing)
```

---

## Files Created

### 1. Models (5 files)

#### `projectModel.js`
- Fields: title, description, status, techStack, owner, members, tasks
- Relationships: owner (User), members (User[]), tasks (Task[])
- Soft delete support

#### `taskModel.js`
- Fields: title, description, project, assignedTo, priority, status, dueDate, labels, comments
- Relationships: project (Project), assignedTo (User), createdBy (User), comments (Comment[])
- Status: todo, in-progress, done
- Priority: low, medium, high

#### `commentModel.js`
- Fields: task, user, message
- Relationships: task (Task), user (User)
- Timestamps for tracking

#### `notificationModel.js`
- Fields: user, type, message, isRead, relatedId, relatedModel
- Types: task_assigned, comment_added, project_invite, status_updated, member_added, task_created
- Soft delete support

---

### 2. Controllers (4 files)

#### `projectController.js`
- `createProject()` - Create new project
- `getAllProjects()` - Get user's projects
- `getProjectById()` - Get single project
- `updateProject()` - Update project (owner only)
- `deleteProject()` - Delete project (owner only)
- `addMember()` - Add member to project (owner only)
- `removeMember()` - Remove member (owner only)

#### `taskController.js`
- `createTask()` - Create task in project
- `getProjectTasks()` - Get all tasks in project
- `getTaskById()` - Get single task
- `updateTask()` - Update task details
- `updateTaskStatus()` - Change task status
- `deleteTask()` - Delete task (owner only)

#### `commentController.js`
- `addComment()` - Add comment to task
- `getTaskComments()` - Get all comments on task
- `updateComment()` - Update comment (author only)
- `deleteComment()` - Delete comment (author only)

#### `notificationController.js`
- `getNotifications()` - Get user notifications
- `markNotificationRead()` - Mark single notification as read
- `markAllNotificationsRead()` - Mark all as read
- `deleteNotification()` - Delete notification
- `getUnreadCount()` - Get unread count

---

### 3. Services (3 files)

#### `projectService.js`
- `createProject()` - Create with user as owner
- `getProjectsByUser()` - Get all user projects
- `getProjectById()` - Fetch with relations
- `updateProject()` - Update with audit trail
- `deleteProject()` - Soft delete
- `addMemberToProject()` - Add member
- `removeMemberFromProject()` - Remove member
- `isProjectMember()` - Check membership
- `isProjectOwner()` - Check ownership

#### `taskService.js`
- `createTask()` - Create and link to project
- `getTasksByProject()` - Get with filters
- `getTaskById()` - Fetch with comments
- `updateTask()` - Update with audit
- `updateTaskStatus()` - Change status
- `deleteTask()` - Soft delete
- `assignTask()` - Assign to user
- `getTasksByUser()` - Get user's tasks

#### `notificationService.js`
- `createNotification()` - Create notification
- `getNotificationsByUser()` - Get with filters
- `markAsRead()` - Mark single
- `markAllAsRead()` - Mark all
- `deleteNotification()` - Soft delete
- `getUnreadCount()` - Count unread
- `notifyProjectMembers()` - Bulk notify

---

### 4. Routes (4 files)

#### `projectRoute.js`
```
POST   /project/create
GET    /project/list
GET    /project/:projectId
PUT    /project/:projectId
DELETE /project/:projectId
POST   /project/:projectId/members
DELETE /project/:projectId/members/:memberId
```

#### `taskRoute.js`
```
POST   /task/create
GET    /task/project/:projectId
GET    /task/:taskId
PUT    /task/:taskId
PATCH  /task/:taskId/status
DELETE /task/:taskId
```

#### `commentRoute.js`
```
POST   /comment/add
GET    /comment/task/:taskId
PUT    /comment/:commentId
DELETE /comment/:commentId
```

#### `notificationRoute.js`
```
GET    /notification/list
PATCH  /notification/:notificationId/read
PATCH  /notification/mark-all/read
DELETE /notification/:notificationId
GET    /notification/unread/count
```

---

### 5. Validation Middleware (4 files)

#### `projectValidate.js`
- `valCreateProject` - Validate title, description, techStack
- `valUpdateProject` - Validate update fields
- `valAddMember` - Validate userId
- `valRemoveMember` - Validate memberId
- `valGetProject` - Validate projectId
- `valGetProjectList` - Validate status filter

#### `taskValidate.js`
- `valCreateTask` - Validate title, projectId, priority
- `valUpdateTask` - Validate update fields
- `valUpdateTaskStatus` - Validate status enum
- `valGetProjectTasks` - Validate filters
- `valGetTask` - Validate taskId

#### `commentValidate.js`
- `valAddComment` - Validate taskId, message
- `valUpdateComment` - Validate message
- `valDeleteComment` - Validate commentId
- `valGetTaskComments` - Validate taskId

#### `notificationValidate.js`
- `valGetNotifications` - Validate isRead filter
- `valMarkNotificationRead` - Validate notificationId
- `valDeleteNotification` - Validate notificationId

---

## Key Features

### Access Control
- Project owner can manage members and delete projects
- Project members can create tasks and comments
- Users can only edit/delete their own comments
- Users can only read their own notifications

### Soft Deletes
All models support soft deletes with:
- `deleted.status` - Boolean flag
- `deleted.at` - Timestamp
- `deleted.by` - User who deleted

### Audit Trail
All models track:
- `createdBy` - User who created
- `updatedBy` - User who last updated
- `createdAt` - Creation timestamp
- `updatedAt` - Update timestamp

### Automatic Notifications
Notifications created for:
- Task assignment
- Comment on assigned task
- Project member addition
- Task status changes

### Validation
All inputs validated using express-validator:
- Required field checks
- Type validation
- Length constraints
- Enum validation
- MongoDB ID validation

---

## Database Collections

1. **users** - User accounts
2. **projects** - Projects
3. **tasks** - Tasks
4. **comments** - Comments
5. **notifications** - Notifications

---

## API Endpoints Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /project/create | Yes | Create project |
| GET | /project/list | Yes | Get user projects |
| GET | /project/:id | Yes | Get project details |
| PUT | /project/:id | Yes | Update project |
| DELETE | /project/:id | Yes | Delete project |
| POST | /project/:id/members | Yes | Add member |
| DELETE | /project/:id/members/:mid | Yes | Remove member |
| POST | /task/create | Yes | Create task |
| GET | /task/project/:pid | Yes | Get project tasks |
| GET | /task/:id | Yes | Get task details |
| PUT | /task/:id | Yes | Update task |
| PATCH | /task/:id/status | Yes | Update status |
| DELETE | /task/:id | Yes | Delete task |
| POST | /comment/add | Yes | Add comment |
| GET | /comment/task/:tid | Yes | Get comments |
| PUT | /comment/:id | Yes | Update comment |
| DELETE | /comment/:id | Yes | Delete comment |
| GET | /notification/list | Yes | Get notifications |
| PATCH | /notification/:id/read | Yes | Mark read |
| PATCH | /notification/mark-all/read | Yes | Mark all read |
| DELETE | /notification/:id | Yes | Delete notification |
| GET | /notification/unread/count | Yes | Get unread count |

---

## Next Steps

1. **Test all APIs** using Postman/Insomnia
2. **Add Socket.IO events** for real-time updates
3. **Implement search functionality** for projects/tasks
4. **Add pagination** to list endpoints
5. **Create frontend** with React
6. **Deploy to production** (Render/Railway)

---

## Notes

- All routes are automatically loaded via `routes/index.js`
- Authentication middleware (`auth.verifyToken`) required on all protected routes
- Validation middleware runs before controllers
- Services handle business logic
- Controllers handle HTTP requests/responses
- Models define database schemas
