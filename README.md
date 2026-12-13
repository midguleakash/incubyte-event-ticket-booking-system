# EventHub – Event Ticket Booking System

A full-stack Event Ticket Booking System built as part of the **Incubyte Software Craftsperson Apprenticeship Assessment**.

EventHub allows users to discover upcoming events, search and filter events, book tickets, and manage their bookings. Administrators can create and manage events and update seat availability.

## 1. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- express-validator

### Development and Testing
- Git and GitHub
- Jest
- Supertest
- Postman

## 2. Features

### Authentication
- User registration and login.
- Password hashing.
- JWT-based authentication.
- Role-based access for users and administrators.
- Protected frontend routes.

### Event Management
- View upcoming events.
- Search events by name and venue.
- Filter by category, date range, and price range.
- Admin event creation, updating, and deletion.
- Add seats to existing events.
- Unique event code validation.

### Ticket Booking
- Book multiple tickets.
- Validate ticket quantity and seat availability.
- Prevent booking past events.
- Automatically update available seats.
- Store booking details, total price, booking date, and status.
- View personal bookings.
- Cancel eligible bookings.
- Restore seats after successful cancellation.

## 3. Business Rules

- Every event must have a unique event code.
- Ticket quantity must be a whole number greater than or equal to one.
- A booking cannot exceed available seats.
- Past events cannot be booked.
- Booking records store the user, event, ticket quantity, total price, booking date, and status.
- Only the booking owner can cancel their booking.
- Cancellation is allowed only before the event starts.
- A booking cannot be cancelled more than once.
- Cancelled tickets are returned to event seat availability.

## 4. Project Structure

```text
incubyte-event-ticket-booking-system/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seed/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   │   ├── integration/
│   │   ├── unit/
│   │   └── setup.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── routes/
│   │   └── ...
│   └── package.json
│
├── prompts/
├── reports/
├── screenshots/
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Install the following:
- Node.js and npm
- MongoDB
- Git

### Clone the Repository

```bash
git clone https://github.com/midguleakash/incubyte-event-ticket-booking-system.git

cd incubyte-event-ticket-booking-system
```

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

Configure the following environment variables:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/event_ticket_booking
JWT_SECRET=your_secure_secret
JWT_EXPIRES_IN=1d

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Replace the example values with your own configuration. Never commit the actual `.env` file.

Start the backend:

```bash
npm run dev
```

### Admin Account Setup

EventHub uses a seed script to create an administrator account.

The seed script:
- Reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from the backend `.env` file.
- Checks whether an administrator account with that email already exists.
- Hashes the password using bcryptjs with 12 salt rounds.
- Creates a user with the `admin` role.
- Avoids creating a duplicate administrator account.

Run the admin seed script from the backend directory:

```bash
npm run seed:admin
```

This command requires the following script to be configured in `backend/package.json`:

```json
"seed:admin": "node src/seed/createAdmin.js"
```

Make sure `createAdmin.js` matches the actual filename of your seed file.

Expected output when a new admin account is created:

```text
Admin account created successfully.
```

If the account already exists:

```text
Admin account already exists.
```

**Important:** The seed script does not update the password or role of an existing account. Configure the credentials before creating the admin account.

### Admin Login Instructions

1. Start the backend and frontend applications.
2. Open the EventHub application in your browser.
3. Navigate to the Login page.
4. Enter the admin email and password configured in the backend `.env` file.
5. After successful authentication, access the Admin Dashboard.

### Demo Admin Credentials

The following are the assessment demo credentials, provided they match the administrator account created in your database:

- **Email:** `admin@gmail.com`
- **Password:** `123456789`

These credentials are for the dedicated assessment demo account only. Do not reuse personal or production credentials.

### Admin Capabilities

Administrators can:
- Access the Admin Dashboard.
- Create new events.
- Update existing event details.
- Delete events.
- Add seats to existing events.
- Manage event availability.

### Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory if required:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

## 6. API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Login |
| POST | `/events` | Create an event (Admin) |
| GET | `/events` | Get upcoming events |
| GET | `/events/search` | Search and filter events |
| PUT | `/events/:id` | Update an event (Admin) |
| DELETE | `/events/:id` | Delete an event (Admin) |
| POST | `/events/:id/book` | Book tickets |
| POST | `/events/:id/add-seats` | Add seats (Admin) |
| GET | `/bookings/me` | Get logged-in user's bookings |
| POST | `/bookings/:id/cancel` | Cancel a booking |

Protected endpoints require a valid JWT authentication token. Administrative operations require the appropriate role.

## 7. Testing

The backend uses Jest and Supertest for automated testing.

Run the backend test suite:

```bash
cd backend
npm test
```

### Latest Test Results

The latest backend test execution completed successfully.

| Test Result | Count |
|---|---:|
| Test Suites Passed | 10 |
| Tests Passed | 94 |
| Failed Tests | 0 |
| Snapshots | 0 |

Execution time: approximately 19.139 seconds.

The complete test execution output is available in:

`reports/backend-test-report.txt`

## 8. Application Screenshots

### Event Homepage
![Event Homepage](screenshots/01-event-home-page.png)

### Discover Events
![Discover Events](screenshots/20-discover-event.png)

### User Registration
![Registration](screenshots/03-signup-page.png)

### Login
![Login](screenshots/04-login-page.png)

### User Dashboard
![User Dashboard](screenshots/05-user-home-page.png)

### My Bookings
![My Bookings](screenshots/06-user-bookings.png)

### Admin Dashboard
![Admin Dashboard](screenshots/07-admin-page.png)

### Admin Add Seats
![Add Seats](screenshots/08-add-seats-by-admin.png)

## 9. My AI Usage

I used ChatGPT as an AI assistant during the development of this project.

### How I Used AI

- Discussed backend architecture and REST API design.
- Explored database models and business rule implementation.
- Discussed JWT authentication and role-based authorization.
- Used AI assistance to understand and troubleshoot backend and frontend errors.
- Discussed Jest and Supertest integration testing.
- Reviewed React components, routing, search filters, and responsive UI improvements.
- Discussed Git commit messages, TDD practices, and project documentation.

### My Approach to AI Assistance

I used AI as a development and learning assistant rather than relying on it blindly. I reviewed suggested implementations, adapted them to my project, ran the application, and tested the functionality.

When errors occurred, I used the explanations to understand the underlying problem and improve my implementation.

### My Reflection

AI assistance helped me explore solutions faster and understand unfamiliar concepts. It also helped me improve my debugging and testing approach.

However, I understand that generated code must be reviewed and validated. I take responsibility for understanding the project's implementation and being able to explain my technical decisions during an interview.

Complete AI conversation histories used during this assessment are included in the `prompts/` directory, as required by the assessment instructions.

## 10. Future Improvements

- Add MongoDB transactions for stronger consistency across booking and cancellation operations.
- Expand automated test coverage, including concurrent booking scenarios.
- Add more detailed application monitoring and logging.
- Deploy the application to a cloud platform.

## 11. Author

**Akash Midgule**

GitHub: https://github.com/midguleakash

Project: EventHub – Event Ticket Booking System

Developed for the Incubyte Software Craftsperson Apprenticeship Assessment.