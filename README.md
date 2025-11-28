# RealtimeChat - Full-Stack Real-Time Messaging Application

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

**A production-ready, real-time chat application demonstrating modern full-stack development practices**

[Features](#-features) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [API Documentation](#-api-documentation) • [Deployment](#-deployment) • [Documentation](#-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [API Documentation](#-api-documentation)
- [Development](#-development)
- [Performance & Optimization](#-performance--optimization)
- [Testing](#-testing)

---

## 🎯 Overview

RealtimeChat is a full-stack, real-time messaging application built with modern web technologies. It demonstrates proficiency in:

- **Microservices Architecture**: Separate services for REST API, WebSocket server, and frontend
- **Real-Time Communication**: WebSocket-based instant messaging with Socket.IO
- **Authentication & Authorization**: JWT-based secure authentication system
- **Component-Based UI**: Modular React components with TypeScript
- **State Management**: Context API for global state management
- **Containerization**: Docker-based deployment with health checks
- **API Design**: RESTful API following best practices

### Key Highlights

- ⚡ **Real-time messaging** with WebSocket connections
- 🔐 **Secure authentication** using JWT tokens
- 🎨 **Modern UI/UX** with Tailwind CSS
- 🏗️ **Scalable architecture** with microservices
- 🐳 **Dockerized** for easy deployment
- 📱 **Responsive design** for all devices
- 🔄 **Optimistic UI updates** for better UX
- 🛡️ **Error handling** and validation throughout

---

## ✨ Features

### Core Features

- **User Authentication**
  - Secure registration and login
  - JWT token-based authentication
  - Token refresh mechanism
  - Protected routes

- **Real-Time Messaging**
  - Instant message delivery via WebSockets
  - Message history persistence
  - Typing indicators (ready for implementation)
  - Online/offline status (ready for implementation)

- **Chat Management**
  - Create group chats
  - Add/remove participants
  - Chat name customization
  - Chat deletion

- **User Management**
  - User profile viewing
  - User search and discovery
  - User list management

### UI/UX Features

- **Modern Design**
  - Dark theme interface
  - Responsive layout
  - Smooth animations
  - Intuitive navigation

- **Component Architecture**
  - Reusable form components
  - Modular chat components
  - Custom hooks for business logic
  - Context-based state management

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Pages      │  │  Components  │  │   Context    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │            │
│         └──────────────────┼──────────────────┘            │
│                            │                                │
└────────────────────────────┼────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
    ┌───────────▼──────────┐  ┌───────────▼──────────┐
    │  REST API (Django)   │  │ WebSocket (Socket.IO)│
    │  - Authentication    │  │  - Real-time events  │
    │  - CRUD Operations   │  │  - Message delivery  │
    │  - Business Logic    │  │  - Room management   │
    └───────────┬──────────┘  └───────────┬──────────┘
                │                         │
                └────────────┬────────────┘
                             │
                ┌────────────▼───────────┐
                │  PostgreSQL Database   │
                │   - Users              │
                │   - Chats              │
                │   - Messages           │
                └────────────────────────┘
```

### Service Architecture

1. **Backend Service (Django REST Framework)**
   - RESTful API endpoints
   - JWT authentication
   - Business logic and validation
   - Database operations

2. **WebSocket Service (Socket.IO)**
   - Real-time message broadcasting
   - Room management
   - Connection handling
   - Event validation

3. **Frontend Service (React + TypeScript)**
   - User interface
   - State management
   - API integration
   - Real-time event handling

---

## 🛠️ Tech Stack

### Frontend
- **React 19.1.0** - UI library
- **TypeScript 5.8.3** - Type safety
- **Vite 6.3.5** - Build tool
- **React Router 7.6.0** - Routing
- **Tailwind CSS 4.1.7** - Styling
- **Socket.IO Client 4.8.1** - WebSocket client
- **Axios 1.9.0** - HTTP client

### Backend
- **Django 5.2.1** - Web framework
- **Django REST Framework 3.16.0** - API framework
- **djangorestframework-simplejwt 5.5.0** - JWT authentication
- **PostgreSQL 17** - Database
- **psycopg2-binary 2.9.10** - Database adapter

### WebSocket
- **Socket.IO 4.8.1** - WebSocket library
- **Express 5.1.0** - HTTP server
- **TypeScript** - Type safety
- **Node.js** - Runtime

### DevOps
- **Docker & Docker Compose** - Containerization
- **PostgreSQL** - Database container
- **PgAdmin** - Database management

---

## 📁 Project Structure

```
RealtimeChat/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── api/                    # API client functions
│   │   │   └── backend/            # REST API calls
│   │   ├── components/            # React components
│   │   │   ├── chat/              # Chat-specific components
│   │   │   ├── common/            # Reusable UI components
│   │   │   ├── forms/             # Form components
│   │   │   │   ├── auth/          # Auth form components
│   │   │   │   ├── chat/          # Chat form components
│   │   │   │   └── fields/        # Form field components
│   │   │   └── ...
│   │   ├── context/               # React contexts
│   │   │   ├── AuthContext.tsx    # Authentication context
│   │   │   └── SocketContext.tsx   # WebSocket context
│   │   ├── hooks/                 # Custom React hooks
│   │   │   ├── useAuthForm.ts     # Auth form logic
│   │   │   └── useFormState.ts    # Form state management
│   │   ├── pages/                 # Page components
│   │   ├── services/              # Business logic services
│   │   ├── types/                 # TypeScript types
│   │   ├── dto/                   # Data transfer objects
│   │   └── config/                # Configuration
│   ├── package.json
│   └── vite.config.ts
│
├── server/                         # Django Backend
│   ├── Auth/                       # Authentication app
│   │   ├── views.py               # Auth views
│   │   ├── serializers.py        # Auth serializers
│   │   ├── urls.py               # Auth routes
│   │   └── utils.py              # Auth utilities
│   ├── User/                      # User management app
│   │   ├── models.py             # User model
│   │   ├── views.py              # User views
│   │   ├── serializers.py        # User serializers
│   │   └── services.py           # User business logic
│   ├── Chat/                      # Chat management app
│   │   ├── models.py             # Chat model
│   │   ├── views.py              # Chat views
│   │   ├── serializers.py        # Chat serializers
│   │   ├── services.py           # Chat business logic
│   │   └── permissions.py        # Chat permissions
│   ├── Message/                   # Message management app
│   │   ├── models.py             # Message model
│   │   ├── views.py              # Message views
│   │   ├── serializers.py        # Message serializers
│   │   └── services.py           # Message business logic
│   ├── realtimechat/             # Django project settings
│   │   ├── settings.py           # Django configuration
│   │   ├── urls.py               # Root URL configuration
│   │   └── exception_handler.py  # Custom exception handling
│   ├── manage.py
│   └── requirements.txt
│
├── socketio/                       # WebSocket Service
│   ├── src/
│   │   ├── socket.ts             # Socket event handlers
│   │   ├── config/               # Configuration
│   │   └── index.ts              # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── docker-compose.yml              # Production Docker setup
├── docker-compose.dev.yml         # Development Docker setup
├── Makefile                       # Convenience commands
└── README.md                      # This file
```

---

## 🚀 Quick Start

### Prerequisites

- **Docker** and **Docker Compose** (recommended)
- OR **Node.js 18+**, **Python 3.11+**, and **PostgreSQL** (for local development)

### Option 1: Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RealtimeChat
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start all services**
   ```bash
   # Development mode (with hot reload)
   make dev

   # Production mode
   make prod
   ```

4. **Access the application**
   - Frontend: http://localhost:4000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/chat/ (Browsable API)
   - SocketIO: http://localhost:3000
   - PgAdmin: http://localhost:5050

### Option 2: Local Development

#### Backend Setup

```bash
cd server
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Set environment variables
export DATABASE_NAME=realtimechat
export DATABASE_USER=postgres
export DATABASE_PASSWORD=postgres
export SECRET_KEY=your-secret-key-here
export DEBUG=True

# Run migrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Start server
python manage.py runserver
```

#### WebSocket Service Setup

```bash
cd socketio
pnpm install

# Set environment variables
export CLIENT_URL=http://localhost:4000
export HOST=0.0.0.0
export PORT=3000

# Start service
pnpm dev
```

#### Frontend Setup

```bash
cd client
pnpm install

# Set environment variables (create .env file)
VITE_API_URL=http://localhost:8000
VITE_SOCKET_URL=http://localhost:3000

# Start development server
pnpm dev
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:8000
```

### Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <access_token>
```

### Endpoints

#### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/signup` | Register new user | No |
| POST | `/auth/login` | User login | No |
| POST | `/auth/verify` | Verify JWT token | No |
| POST | `/auth/refresh` | Refresh access token | No |

**Sign Up Request:**
```json
{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "securepassword"
}
```

**Sign Up Response:**
```json
{
  "status": "success",
  "data": {
    "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    }
  }
}
```

**Login Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

#### Users

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/user/` | Get all users | Yes |
| GET | `/user/{id}/` | Get user by ID | Yes |

**Get All Users Response:**
```json
{
  "status": "success",
  "data": {
    "users": [
      {
        "id": 1,
        "email": "user@example.com",
        "firstName": "John",
        "lastName": "Doe"
      }
    ]
  }
}
```

#### Chats

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/chat/` | Get all chats for current user | Yes |
| GET | `/chat/{id}/` | Get chat by ID | Yes |
| POST | `/chat/` | Create new chat | Yes |
| PATCH | `/chat/{id}/` | Update chat | Yes |
| DELETE | `/chat/{id}/` | Delete chat | Yes |

**Create Chat Request:**
```json
{
  "name": "Team Chat",
  "users": [1, 2, 3]
}
```

**Create Chat Response:**
```json
{
  "status": "success",
  "data": {
    "chat": {
      "id": 1,
      "name": "Team Chat",
      "users": [
        {
          "id": 1,
          "email": "user1@example.com",
          "firstName": "John",
          "lastName": "Doe"
        }
      ],
      "messages": []
    }
  }
}
```

#### Messages

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/message/` | Get all messages | Yes |
| GET | `/message/{id}/` | Get message by ID | Yes |
| POST | `/message/` | Create new message | Yes |
| PATCH | `/message/{id}/` | Update message | Yes |
| DELETE | `/message/{id}/` | Delete message | Yes |

**Create Message Request:**
```json
{
  "message": "Hello, world!",
  "chatId": 1
}
```

**Create Message Response:**
```json
{
  "status": "success",
  "data": {
    "message": {
      "id": 1,
      "message": "Hello, world!",
      "chatId": 1,
      "sender": {
        "id": 1,
        "email": "user@example.com",
        "firstName": "John",
        "lastName": "Doe"
      },
      "sent_at": "2024-01-01T12:00:00Z"
    }
  }
}
```

### Response Format

All API responses follow the JSend format:

**Success:**
```json
{
  "status": "success",
  "data": { ... }
}
```

**Fail (Client Error):**
```json
{
  "status": "fail",
  "message": "Error message"
}
```

**Error (Server Error):**
```json
{
  "status": "error",
  "message": "Internal server error"
}
```

---

## 🔌 Socket.IO Events

### Client → Server Events

#### `join_chat`
Join a chat room to receive messages.

**Payload:**
```typescript
chatId: number
```

**Example:**
```javascript
socket.emit("join_chat", 1);
```

#### `leave_chat`
Leave a chat room.

**Payload:**
```typescript
chatId: number
```

**Example:**
```javascript
socket.emit("leave_chat", 1);
```

#### `send_message`
Send a message to a chat room.

**Payload:**
```typescript
{
  message: {
    id: number;
    message: string;
    chatId: number;
    sender: {
      id: number;
      firstName: string;
      lastName: string;
    };
    sent_at: string;
  }
}
```

**Example:**
```javascript
socket.emit("send_message", {
  message: {
    id: Date.now(),
    message: "Hello!",
    chatId: 1,
    sender: { id: 1, firstName: "John", lastName: "Doe" },
    sent_at: new Date().toISOString()
  }
});
```

### Server → Client Events

#### `receive_message`
Receive a new message in a chat room.

**Payload:**
```typescript
{
  id: number;
  message: string;
  chatId: number;
  sender: {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
  };
  sent_at: string;
}
```

**Example Handler:**
```javascript
socket.on("receive_message", (message) => {
  console.log("New message:", message);
});
```

#### `chat_error`
Error occurred in chat operation.

**Payload:**
```typescript
{
  message: string;
}
```

**Example Handler:**
```javascript
socket.on("chat_error", (error) => {
  console.error("Chat error:", error.message);
});
```

---

## 💻 Development

### Code Style

- **Backend**: Follows PEP 8 Python style guide
- **Frontend**: ESLint and TypeScript strict mode
- **TypeScript**: Strict type checking enabled

### Available Commands

```bash
# Development
make dev          # Start all services in development mode

# Production
make prod         # Start all services in production mode

# Stop services
make stop         # Stop all running containers

# Backend
cd server
python manage.py makemigrations  # Create migrations
python manage.py migrate         # Apply migrations
python manage.py createsuperuser # Create admin user
python manage.py test            # Run tests

# Frontend
cd client
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm lint         # Run linter
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_NAME=realtimechat
DATABASE_USER=postgres
DATABASE_PASSWORD=your-secure-password

# Django Configuration
SECRET_KEY=your-django-secret-key-change-in-production
DEBUG=True
ALLOWED_HOSTS=backend,localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:4000,http://localhost:5173

# SocketIO Configuration
CLIENT_URL=http://localhost:4000
HOST=0.0.0.0
PORT=3000
NODE_ENV=development

# Frontend Environment Variables
VITE_API_URL=http://localhost:8000
VITE_SOCKET_URL=http://localhost:3000

# PgAdmin Configuration (optional)
PGADMIN_EMAIL=admin@admin.com
PGADMIN_PASSWORD=pgadmin4
```

---

## ⚡ Performance & Optimization

### Implemented Optimizations

- **Optimistic UI Updates**: Messages appear instantly before server confirmation
- **Component Lazy Loading**: Code splitting for better initial load
- **Database Indexing**: Optimized queries with proper indexes
- **Connection Pooling**: Efficient database connection management
- **WebSocket Reconnection**: Automatic reconnection on connection loss
- **Pagination**: API responses are paginated (10 items per page)

### Future Optimizations

- [ ] Message pagination in chat view
- [ ] Image/file upload support
- [ ] Message search functionality
- [ ] Read receipts
- [ ] Typing indicators
- [ ] Online/offline status
- [ ] Push notifications
- [ ] Redis caching layer
- [ ] CDN for static assets

---

## 🔒 Security Features

### Implemented Security Measures

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Django's built-in password hashing
- **CORS Configuration**: Restricted cross-origin requests
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Prevention**: Django ORM prevents SQL injection
- **XSS Protection**: React automatically escapes content
- **HTTPS Ready**: Configured for SSL/TLS in production
- **Environment Variables**: Sensitive data stored in environment variables
- **Error Handling**: Secure error messages (no sensitive data exposure)

### Security Best Practices

- Never commit `.env` files
- Use strong secret keys in production
- Regularly update dependencies
- Implement rate limiting (recommended)
- Use HTTPS in production
- Implement CSRF protection (Django default)

---

## 🧪 Testing

### Running Tests

```bash
# Backend tests
cd server
python manage.py test

# Frontend tests (when configured)
cd client
pnpm test
```

### Test Coverage

- Unit tests for API endpoints
- Integration tests for WebSocket events
- Component tests for React components (ready for implementation)

---

## 👤 Author

**Ilkin Imanov**
- LinkedIn: [linkedin.com/in/ilkinimanov/]
- Email: [imanov.ilkin.03@gmail.com]

---

<div align="center">

**Built with ❤️ using modern web technologies**

⭐ Star this repo if you find it helpful!

</div>
