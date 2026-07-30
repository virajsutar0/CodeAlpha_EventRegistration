# Event Registration API

## Project Description

This project is a RESTful Event Registration API developed using Node.js, Express.js, MongoDB, and JWT Authentication.

Users can register and login securely. Admins can create and manage events, and users can register or cancel event registrations.

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Thunder Client / Postman

---

## Features

### Authentication

- User Registration
- User Login
- JWT Token Generation

### Event Management

- Create Event
- Get All Events
- Get Single Event
- Update Event
- Delete Event

### Registration Management

- Register for Event
- View Registrations
- Cancel Registration

---

## Installation

Clone the repository

```bash
git clone YOUR_REPOSITORY_LINK
```

Install dependencies

```bash
npm install
```

Create .env file

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run Project

```bash
npm run dev
```

Server

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Events

POST /api/events

GET /api/events

GET /api/events/:id

PUT /api/events/:id

DELETE /api/events/:id

### Registrations

POST /api/registrations

GET /api/registrations

DELETE /api/registrations/:id

---

## Author

Viraj Sutar