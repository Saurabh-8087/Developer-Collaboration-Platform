# Developer Collaboration Platform - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

---

## 1. PROJECT APIs

### Create Project
**POST** `/project/create`

**Auth Required:** Yes

**Request Body:**
```json
{
  "title": "Developer Platform",
  "description": "Team collaboration app",
  "techStack": ["React", "Node.js", "MongoDB"]
}
```

**Response:**
```json
{
  "status": 201,
  "msg": "Project created successfully",
  "data": {
    "id": "project_id",
    "title": "Developer Platform",
    "description": "Team collaboration app",
    "status": "active",
    "techStack": ["React", "Node.js", "MongoDB"],
    "owner": { "id": "user_id", "fName": "John", "lName": "Doe", "email": "john@example.com" },
    "members": [{ "id": "user_id", "fName": "John", "lName": "Doe" }],
    "createdAt": "2024-05-15T10:00:00Z"
  }
}
```

---

### Get All Projects
**GET** `/project/list`

**Auth Required:** Yes

**Query Parameters:**
- `status` (optional): "active", "completed", "archived"

**Response:**
```json
{
  "status": 200,
  "msg": "Projects fetched successfully",
  "data": [
    {
      "id": "project_id",
      "title": "Developer Platform",
      "status": "active",
      "owner": { "id": "user_id", "fName": "John" },
      "members": [...]
    }
  ]
}
```

---

### Get Single Project
**GET** `/project/:projectId`

**Auth Required:** Yes

**Response:**
```json
{
  "status": 200,
  "msg": "Project fetched successfully",
  "data": {
    "id": "project_id",
    "title": "Developer Platform",
    "description": "Team collaboration app",
    "status": "active",
    "techStack": ["React", "Node.js"],
    "owner": { "id": "user_id", "fName": "John" },
    "members": [...],
    "tasks": [...]
  }
}
```

---

### Update Project
**PUT** `/project/:projectId`

**Auth Required:** Yes (Owner only)

**Request Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "techStack": ["React", "Vue.js"],
  "status": "completed"
}
```

**Response:** Same as Get Single Project

---

### Delete Project
**DELETE** `/project/:projectId`

**Auth Required:** Yes (Owner only)

**Response:**
```json
{
  "status": 200,
  "msg": "Project deleted successfully",
  "data": null
}
```

---

### Add Member to Project
**POST** `/project/:projectId/members`

**Auth Required:** Yes (Owner only)

**Request Body:**
```json
{
  "userId": "member_user_id"
}
```

**Response:** Same as Get Single Project

---

### Remove Member from Project
**DELETE** `/project/:projectId/members/:memberId`

**Auth Required:** Yes (Owner only)

**Response:** Same as Get Single Project

---

## 2. TASK APIs

### Create Task
**POST** `/task/create`

**Auth Required:** Yes (Project member)

**Request Body:**
```json
{
  "title": "Build Login API",
  "description": "JWT authentication",
  "projectId": "project_id",
  "assignedTo": "user_id",
  "priority": "high",
  "dueDate": "2024-06-15T00:00:00Z",
  "labels": ["backend", "authentication"]
}
```

**Response:**
```json
{
  "status": 201,
  "msg": "Task created successfully",
  "data": {
    "id": "task_id",
    "title": "Build Login API",
    "description": "JWT authentication",
    "project": { "id": "project_id", "title": "Developer Platform" },
    "assignedTo": { "id": "user_id", "fName": "Jane" },
    "priority": "high",
    "status": "todo",
    "dueDate": "2024-06-15T00:00:00Z",
    "labels": ["backend", "authentication"],
    "createdAt": "2024-05-15T10:00:00Z"
  }
}
```

---

### Get Project Tasks
**GET** `/task/project/:projectId`

**Auth Required:** Yes

**Query Parameters:**
- `status` (optional): "todo", "in-progress", "done"
- `priority` (optional): "low", "medium", "high"

**Response:**
```json
{
  "status": 200,
  "msg": "Tasks fetched successfully",
  "data": [
    {
      "id": "task_id",
      "title": "Build Login API",
      "status": "in-progress",
      "priority": "high",
      "assignedTo": { "id": "user_id", "fName": "Jane" }
    }
  ]
}
```

---

### Get Single Task
**GET** `/task/:taskId`

**Auth Required:** Yes

**Response:**
```json
{
  "status": 200,
  "msg": "Task fetched successfully",
  "data": {
    "id": "task_id",
    "title": "Build Login API",
    "description": "JWT authentication",
    "project": { "id": "project_id", "title": "Developer Platform" },
    "assignedTo": { "id": "user_id", "fName": "Jane" },
    "priority": "high",
    "status": "in-progress",
    "dueDate": "2024-06-15T00:00:00Z",
    "labels": ["backend", "authentication"],
    "comments": [...]
  }
}
```

---

### Update Task
**PUT** `/task/:taskId`

**Auth Required:** Yes (Project member)

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "priority": "medium",
  "dueDate": "2024-06-20T00:00:00Z",
  "labels": ["backend"]
}
```

**Response:** Same as Get Single Task

---

### Update Task Status
**PATCH** `/task/:taskId/status`

**Auth Required:** Yes (Project member)

**Request Body:**
```json
{
  "status": "done"
}
```

**Response:** Same as Get Single Task

---

### Delete Task
**DELETE** `/task/:taskId`

**Auth Required:** Yes (Project owner)

**Response:**
```json
{
  "status": 200,
  "msg": "Task deleted successfully",
  "data": null
}
```

---

## 3. COMMENT APIs

### Add Comment
**POST** `/comment/add`

**Auth Required:** Yes (Project member)

**Request Body:**
```json
{
  "taskId": "task_id",
  "message": "Working on this now"
}
```

**Response:**
```json
{
  "status": 201,
  "msg": "Comment added successfully",
  "data": {
    "id": "comment_id",
    "task": "task_id",
    "user": { "id": "user_id", "fName": "John", "lName": "Doe" },
    "message": "Working on this now",
    "createdAt": "2024-05-15T10:30:00Z"
  }
}
```

---

### Get Task Comments
**GET** `/comment/task/:taskId`

**Auth Required:** Yes

**Response:**
```json
{
  "status": 200,
  "msg": "Comments fetched successfully",
  "data": [
    {
      "id": "comment_id",
      "task": "task_id",
      "user": { "id": "user_id", "fName": "John" },
      "message": "Working on this now",
      "createdAt": "2024-05-15T10:30:00Z"
    }
  ]
}
```

---

### Update Comment
**PUT** `/comment/:commentId`

**Auth Required:** Yes (Comment author only)

**Request Body:**
```json
{
  "message": "Updated message"
}
```

**Response:** Same as Add Comment

---

### Delete Comment
**DELETE** `/comment/:commentId`

**Auth Required:** Yes (Comment author only)

**Response:**
```json
{
  "status": 200,
  "msg": "Comment deleted successfully",
  "data": null
}
```

---

## 4. NOTIFICATION APIs

### Get Notifications
**GET** `/notification/list`

**Auth Required:** Yes

**Query Parameters:**
- `isRead` (optional): "true" or "false"

**Response:**
```json
{
  "status": 200,
  "msg": "Notifications fetched successfully",
  "data": [
    {
      "id": "notification_id",
      "type": "task_assigned",
      "message": "You have been assigned to task 'Build Login API'",
      "isRead": false,
      "relatedId": "task_id",
      "relatedModel": "Task",
      "createdAt": "2024-05-15T10:00:00Z"
    }
  ]
}
```

---

### Mark Notification as Read
**PATCH** `/notification/:notificationId/read`

**Auth Required:** Yes

**Response:**
```json
{
  "status": 200,
  "msg": "Notification marked as read",
  "data": {
    "id": "notification_id",
    "isRead": true
  }
}
```

---

### Mark All Notifications as Read
**PATCH** `/notification/mark-all/read`

**Auth Required:** Yes

**Response:**
```json
{
  "status": 200,
  "msg": "All notifications marked as read",
  "data": null
}
```

---

### Delete Notification
**DELETE** `/notification/:notificationId`

**Auth Required:** Yes

**Response:**
```json
{
  "status": 200,
  "msg": "Notification deleted successfully",
  "data": null
}
```

---

### Get Unread Count
**GET** `/notification/unread/count`

**Auth Required:** Yes

**Response:**
```json
{
  "status": 200,
  "msg": "Unread count fetched successfully",
  "data": {
    "count": 5
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "status": 400,
  "msg": "Validation error",
  "data": [
    {
      "msg": "Title is required",
      "param": "title"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "status": 401,
  "msg": "Unauthorized",
  "data": null
}
```

### 403 Forbidden
```json
{
  "status": 403,
  "msg": "You don't have access to this resource",
  "data": null
}
```

### 404 Not Found
```json
{
  "status": 404,
  "msg": "Resource not found",
  "data": null
}
```

### 500 Internal Server Error
```json
{
  "status": 500,
  "msg": "Internal server error",
  "data": null
}
```

---

## Notification Types

- `task_assigned` - User assigned to a task
- `comment_added` - Comment added on assigned task
- `project_invite` - User added to project
- `status_updated` - Task status changed
- `member_added` - Member added to project
- `task_created` - New task created in project

---

## Status Codes

- **200** - OK
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **500** - Internal Server Error

---

## Rate Limiting

Rate limiting is applied to prevent abuse. Default limits:
- 100 requests per 15 minutes per IP

---

## Testing with Postman

1. Register a user via `/user/register`
2. Login via `/user/login` to get JWT token
3. Add token to Authorization header: `Bearer <token>`
4. Test all endpoints

---

## Socket.IO Events (Real-time)

### Connection
```javascript
socket.on('connection', () => {
  socket.emit('join_project', { projectId: 'project_id' });
});
```

### Task Events
```javascript
socket.on('task_created', (task) => {});
socket.on('task_updated', (task) => {});
socket.on('task_deleted', (taskId) => {});
socket.on('status_changed', (task) => {});
```

### Comment Events
```javascript
socket.on('comment_added', (comment) => {});
```

### Notification Events
```javascript
socket.on('notification_received', (notification) => {});
```
