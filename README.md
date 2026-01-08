# Saraha Backend API

Backend REST API built with Node.js and Express for learning and practice purposes. The project focuses on authentication, clean architecture, validation, and proper error handling.

---

## Features

* User registration and login
* Authentication & authorization using JWT
* Email confirmation
* Password reset flow
* Input validation using Joi
* Centralized error handling
* MongoDB database with Mongoose
* Clean and scalable project structure

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* Joi
* Nodemailer

---

## Project Structure

```
src/
 ├── DB/
 ├── config/
 ├── constants/
 ├── middlewares/
 ├── modules/
 ├── services/
 ├── utils/
 ├── validators/
 └── main.js
index.js
```

---

## Setup & Run

1. Clone the repository
2. Install project dependencies
3. Create a `.env` file based on `.env.example`
4. Run the project in development mode

---

## Environment Variables

The following environment variables are required:

* PORT
* DB_URI
* JWT_SECRET
* EMAIL
* EMAIL_PASSWORD

All variables are documented in the `.env.example` file.

---

## Notes

* This project is built for learning and practice purposes
* Still under improvement and refactoring
* Feedback and suggestions are welcome

---

## Author

Youssef
