# School Management API

A RESTful API built using Node.js, Express.js, and MySQL to manage school data.  
This project allows users to add schools and retrieve a list of schools sorted by proximity to a user’s location.

## Live API

Deployed Railway URL:

https://school-management-api-production-1eb1.up.railway.app/

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- Railway (Deployment)
- Postman (API Testing)

---

## Features

- Add a new school to database
- Input validation for required fields
- Fetch all schools sorted by nearest distance
- Hosted live for public testing

---

## Project Structure

school-management-api/
│── server.js  
│── db.js  
│── package.json  
│── .env  
│── routes/  
│   └── schoolRoutes.js

---

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/your-username/school-management-api.git
cd school-management-api
```
### 2. Install Dependencies

```bash
npm install
```

### 3. Create .env file

```bash
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=schooldb
DB_PORT=3306
```
### 4. Create MySQL Database

```bash
CREATE DATABASE schooldb;

USE schooldb;

CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(255) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL
);
```

### 5. Run Project

```bash
npm run dev
```

## API Endpoints

### 1. Add School

### Endpoint
```bash
POST /addSchool
```
### Request Body
```bash
{
  "name": "Delhi Public School",
  "address": "Delhi",
  "latitude": 28.7041,
  "longitude": 77.1025
}
```

### Success Response
```bash
{
  "message": "School added successfully",
  "id": 1
}
```

### 2. List Schools

### Endpoint
```bash
GET /listSchools?latitude=28.6139&longitude=77.2090
```
### Success Response
```bash
[
  {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Delhi",
    "latitude": 28.7041,
    "longitude": 77.1025,
    "distance": 12.4
  }
]
```

### Distance Sorting Logic

Schools are sorted using geographical distance calculated from the user’s latitude and longitude coordinates.

### Postman Collection

https://solar-spaceship-585933.postman.co/workspace/My-Workspace~8eebce8f-301d-4d04-81ca-27f156e69fbc/collection/69974731c9d9044f5f8d099b?action=share&creator=34244479&active-environment=34244479-35bfcde7-070f-4f66-8de1-1bf4e2946f78

## Author
### Luv Sharma
