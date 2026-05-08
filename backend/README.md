
# TaskFlow Backend

Spring Boot backend for the TaskFlow Full Stack Application.

## 🚀 Tech Stack
- Java 17
- Spring Boot
- Spring Data JPA
- H2 Database
- Maven
- REST APIs


## 📌 Features
- User Registration
- User Login
- Task Management APIs
- H2 In-Memory Database
- RESTful API Architecture
- CORS Enabled for Frontend Integration


##  Project Structure


src/main/java/com/taskflow/backend
│
├── controller
├── entity
├── repository
├── config
└── BackendApplication.java


## ⚙️ Run the Backend

### 1. Clone Repository

```bash
git clone <your-github-link>
cd backend
```

### 2. Run Application

Windows:

```bash
./mvnw spring-boot:run
```

OR

```bash
mvn spring-boot:run
```

---

## 🌐 Backend Runs On

```plaintext
http://localhost:2426
```

---

## 🗄️ H2 Database Console

```plaintext
http://localhost:2426/h2-console
```

### JDBC URL

Copy the generated JDBC URL from terminal logs.

Example:

```plaintext
jdbc:h2:mem:3fc05fb0-48ec-475e-8824-16f6a83aa5a4
```

### Username


sa

### Password

Leave empty.



##  API Endpoints

### Authentication

| Method | Endpoint       | Description   |
| ------ | -------------- | ------------- |
| POST   | /auth/register | Register User |
| POST   | /auth/login    | Login User    |

### Tasks

| Method | Endpoint    | Description   |
| ------ | ----------- | ------------- |
| GET    | /tasks      | Get All Tasks |
| POST   | /tasks      | Create Task   |
| PUT    | /tasks/{id} | Update Task   |
| DELETE | /tasks/{id} | Delete Task   |



## 🧪 Sample Task JSON


{
  "title": "Learn Spring Boot",
  "description": "Practice backend project",
  "status": "PENDING"
}


## 👨‍💻 Developed By

Bhavya yarlagadda
