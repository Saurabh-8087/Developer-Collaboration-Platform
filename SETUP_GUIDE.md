# Backend Setup Guide - Developer Collaboration Platform

## What Was Added

You now have a complete backend structure with:
- ✅ 4 New Models (Project, Task, Comment, Notification)
- ✅ 4 New Controllers (Project, Task, Comment, Notification)
- ✅ 3 New Services (Project, Task, Notification)
- ✅ 4 New Route Files (Project, Task, Comment, Notification)
- ✅ 4 New Validation Middleware Files
- ✅ Complete API Documentation
- ✅ 20+ API Endpoints

---

## Quick Start

### 1. Install Dependencies (if not already done)
```bash
npm install
```

### 2. Environment Variables
Make sure your `.env.local` has:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### 3. Start the Server
```bash
npm start
```

Or with nodemon (for development):
```bash
npm run dev
```

---

## Testing the APIs

### Using Postman

#### 1. Register User
```
POST http://localhost:5000/user/register
Body:
{
  "fName": "John",
  "lName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### 2. Login User
```
POST http://localhost:5000/user/login
Body:
{
  "email": "john@example.com",
  "password": "password123"
}
```
Copy the returned `token` and add to Authorization header.

#### 3. Create Project
```
POST http://localhost:5000/project/create
Headers:
Authorization: Bearer <token>

Body:
{
  "title": "My First Project",
  "description": "A test project",
  "techStack": ["React", "Node.js", "MongoDB"]
}
```

#### 4. Get All Projects
```
GET http://localhost:5000/project/list
Headers:
Authorization: Bearer <token>
```

#### 5. Create Task
```
POST http://localhost:5000/task/create
Headers:
Authorization: Bearer <token>

Body:
{
  "title": "Build Login Page",
  "description": "Create login UI",
  "projectId": "<project_id_from_step_3>",
  "priority": "high",
  "dueDate": "2024-06-15T00:00:00Z"
}
```

#### 6. Get Project Tasks
```
GET http://localhost:5000/task/project/<project_id>
Headers:
Authorization: Bearer <token>
```

#### 7. Add Comment
```
POST http://localhost:5000/comment/add
Headers:
Authorization: Bearer <token>

Body:
{
  "taskId": "<task_id_from_step_5>",
  "message": "Started working on this"
}
```

#### 8. Get Notifications
```
GET http://localhost:5000/notification/list
Headers:
Authorization: Bearer <token>
```

---

## API Endpoints Reference

### Projects
- `POST /project/create` - Create new project
- `GET /project/list` - Get all user projects
- `GET /project/:projectId` - Get project details
- `PUT /project/:projectId` - Update project
- `DELETE /project/:projectId` - Delete project
- `POST /project/:projectId/members` - Add member
- `DELETE /project/:projectId/members/:memberId` - Remove member

### Tasks
- `POST /task/create` - Create task
- `GET /task/project/:projectId` - Get project tasks
- `GET /task/:taskId` - Get task details
- `PUT /task/:taskId` - Update task
- `PATCH /task/:taskId/status` - Update status
- `DELETE /task/:taskId` - Delete task

### Comments
- `POST /comment/add` - Add comment
- `GET /comment/task/:taskId` - Get task comments
- `PUT /comment/:commentId` - Update comment
- `DELETE /comment/:commentId` - Delete comment

### Notifications
- `GET /notification/list` - Get notifications
- `PATCH /notification/:notificationId/read` - Mark as read
- `PATCH /notification/mark-all/read` - Mark all as read
- `DELETE /notification/:notificationId` - Delete notification
- `GET /notification/unread/count` - Get unread count

---

## File Structure

```
src/
├── app/
│   ├── controllers/
│   │   ├── projectController.js       ← Project CRUD
│   │   ├── taskController.js          ← Task CRUD
│   │   ├── commentController.js       ← Comment CRUD
│   │   └── notificationController.js  ← Notification CRUD
│   │
│   ├── models/
│   │   ├── projectModel.js            ← Project schema
│   │   ├── taskModel.js               ← Task schema
│   │   ├── commentModel.js            ← Comment schema
│   │   └── notificationModel.js       ← Notification schema
│   │
│   ├── services/
│   │   ├── projectService.js          ← Project business logic
│   │   ├── taskService.js             ← Task business logic
│   │   └── notificationService.js     ← Notification business logic
│   │
│   └── middleware/validation/
│       ├── projectValidate.js         ← Project validation
│       ├── taskValidate.js            ← Task validation
│       ├── commentValidate.js         ← Comment validation
│       └── notificationValidate.js    ← Notification validation
│
└── routes/
    ├── projectRoute.js                ← Project routes
    ├── taskRoute.js                   ← Task routes
    ├── commentRoute.js                ← Comment routes
    └── notificationRoute.js           ← Notification routes
```

---

## Database Schema Overview

### Project
```javascript
{
  title: String,
  description: String,
  status: "active" | "completed" | "archived",
  techStack: [String],
  owner: ObjectId (User),
  members: [ObjectId] (User),
  tasks: [ObjectId] (Task),
  timestamps: true
}
```

### Task
```javascript
{
  title: String,
  description: String,
  project: ObjectId (Project),
  assignedTo: ObjectId (User),
  createdBy: ObjectId (User),
  priority: "low" | "medium" | "high",
  status: "todo" | "in-progress" | "done",
  dueDate: Date,
  labels: [String],
  comments: [ObjectId] (Comment),
  timestamps: true
}
```

### Comment
```javascript
{
  task: ObjectId (Task),
  user: ObjectId (User),
  message: String,
  timestamps: true
}
```

### Notification
```javascript
{
  user: ObjectId (User),
  type: "task_assigned" | "comment_added" | "project_invite" | "status_updated",
  message: String,
  isRead: Boolean,
  relatedId: ObjectId,
  relatedModel: "Task" | "Project" | "Comment",
  timestamps: true
}
```

---

## Key Features

### ✅ Access Control
- Only project owner can delete/update projects
- Only project members can create tasks
- Only comment author can edit/delete comments
- Users can only see their own notifications

### ✅ Automatic Notifications
- Task assignment notifications
- Comment notifications
- Project invite notifications
- Status update notifications

### ✅ Validation
- All inputs validated with express-validator
- MongoDB ID validation
- Enum validation for status/priority
- Length constraints on text fields

### ✅ Soft Deletes
- No permanent data loss
- Track who deleted and when
- Easy to implement restore functionality

### ✅ Audit Trail
- Track who created/updated records
- Timestamps on all operations
- Complete history of changes

---

## Common Issues & Solutions

### Issue: "Cannot find module"
**Solution:** Make sure all files are in the correct directories as shown in file structure.

### Issue: MongoDB connection error
**Solution:** Check your `MONGO_URI` in `.env.local` and ensure MongoDB is running.

### Issue: JWT token errors
**Solution:** Make sure you're including the token in Authorization header: `Bearer <token>`

### Issue: Validation errors
**Solution:** Check the error response for which field failed validation and adjust your request body.

---

## Next Steps

1. **Test all endpoints** in Postman
2. **Add Socket.IO** for real-time updates
3. **Implement search** functionality
4. **Add pagination** to list endpoints
5. **Create React frontend**
6. **Deploy to production**

---

## Documentation Files

- `API_DOCUMENTATION.md` - Complete API reference
- `BACKEND_STRUCTURE.md` - Detailed backend structure
- `SETUP_GUIDE.md` - This file

---

## Support

For issues or questions:
1. Check the API_DOCUMENTATION.md
2. Review the controller code
3. Check validation middleware for input requirements
4. Verify database connection

---

## Production Checklist

- [ ] Set strong JWT_SECRET
- [ ] Enable CORS properly
- [ ] Add rate limiting
- [ ] Enable HTTPS
- [ ] Set up logging
- [ ] Configure MongoDB Atlas
- [ ] Deploy to Render/Railway
- [ ] Set up CI/CD
- [ ] Add monitoring
- [ ] Backup database regularly
