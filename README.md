# 📝 Todo Board Application (Full Stack)

A **JWT-secured full‑stack Todo Board application** built using **Spring Boot (Backend)** and **React.js (Frontend)**.
This project is designed as a **placement‑ready assessment project**, demonstrating real‑world authentication, authorization, and CRUD workflows.

---

## 🚀 Features

### 🔐 Authentication & Security

* User authentication using **JWT (JSON Web Token)**
* Secure APIs with **Spring Security**
* Stateless backend (no sessions)
* Password encryption using **BCrypt**

### 📋 Boards & Todos

* Create and view Boards (per user)
* Create, view Todos under Boards
* User‑specific data isolation
* Protected APIs (only logged‑in users can access)

### 🖥 Frontend

* React Context API for authentication state
* Axios interceptor for JWT Authorization header
* Responsive UI
* Modal‑based interactions

---

## 🛠 Tech Stack

### Backend

* Java 17+
* Spring Boot **4.0.2**
* Spring Security
* JWT
* JPA / Hibernate
* PostgreSQL / MySQL (or H2 for testing)

### Frontend

* React.js
* Axios
* Context API
* Tailwind CSS

---

## 📂 Project Structure

```
backend/
 ├── controller/
 ├── config/
 ├── entity/
 ├── repository/
 ├── util/
 └── TodoAppApplication.java

frontend/
 ├── components/
 ├── pages/
 ├── context/
 ├── services/
 └── App.jsx
```

---

## ⚙️ Backend Setup (Spring Boot)

### 1️⃣ Clone the repository

```bash
git clone <repo-url>
cd backend
```

### 2️⃣ Configure Database (`application.properties`)

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/todo_db
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

jwt.secret=your_jwt_secret_key
jwt.expiration=86400000
```

### 3️⃣ Run Backend

```bash
mvn spring-boot:run
```

Backend will start at:

```
http://localhost:8080
```

---

## ⚙️ Frontend Setup (React)

### 1️⃣ Navigate to frontend

```bash
cd frontend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start React App

```bash
npm start
```

Frontend will run at:

```
http://localhost:3000
```

---

## 🔑 Authentication Flow

### Register (Backend Only)

```http
POST /api/auth/register
{
  "email": "user@gmail.com",
  "password": "123456"
}
```

### Login

```http
POST /api/auth/login
{
  "email": "user@gmail.com",
  "password": "123456"
}
```

✔ Returns JWT token
✔ Token stored in browser localStorage
✔ Automatically attached to API calls

---

## 🔐 Protected APIs

All below APIs require:

```
Authorization: Bearer <JWT_TOKEN>
```

### Create Board

```http
POST /api/boards?name=MyBoard
```

### Get Boards

```http
GET /api/boards
```

### Create Todo

```http
POST /api/todos?boardId=1
{
  "title": "My Task"
}
```

### Get Todos

```http
GET /api/todos/{boardId}
```

---

## 🧪 Testing

* Backend APIs tested using **Postman**
* JWT validation tested via protected endpoints
* Frontend tested via browser

---

## 💬 Interview Notes

* Demonstrates **real‑world JWT authentication**
* Clear separation of frontend & backend
* Secure API design
* Placement‑ready architecture

---

## 📌 Future Improvements

* Update & Delete Boards
* Update & Delete Todos
* User registration UI
* Deployment (Docker / AWS)

---

## 👤 Author

**Umakant Kumar**
Software Engineering Student
Full Stack Developer

---

✅ *This project is created for placement and technical assessment purposes.*
