# LMS Backend API

RESTful API for a Learning Management System (LMS) built with **Node.js** and **Express**, structured with modular routes and controllers following JSend-style responses.

## Tech Stack

- **Runtime & Framework:** Node.js, Express
- **Configuration:** dotenv, cross-env
- **Code Quality:** ESLint (Flat Config), Prettier

## Getting Started Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/husseinshama/LMS
   cd LMS
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `config.env` file in the root directory:

   ```env
   NODE_ENV=development
   PORT=8000
   ```

4. **Run the server**
   ```bash
   npm run start:dev
   ```

## API Endpoints

### Courses

- `GET /api/v1/courses` — Get all courses
- `POST /api/v1/courses` — Create a new course
- `GET /api/v1/courses/:id` — Get a single course by ID
- `PATCH /api/v1/courses/:id` — Update a course
- `DELETE /api/v1/courses/:id` — Delete a course

### Users

- `GET /api/v1/users` — Get all users
- `POST /api/v1/users` — Create a new user
- `GET /api/v1/users/:id` — Get a single user by ID
- `PATCH /api/v1/users/:id` — Update a user
- `DELETE /api/v1/users/:id` — Delete a user

## Roadmap

- [x] Modular project structure (`routes`, `controllers`) & param middleware
- [x] Environment variables & ESLint/Prettier setup
- [ ] Database integration (MongoDB / Mongoose)
- [ ] Authentication & authorization
