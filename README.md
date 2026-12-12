# Task Management & Tracking Application

A backend-focused Task Management and Tracking Web Application built using Node.js, Express.js, MongoDB, and RabbitMQ.

The application allows users to manage their tasks, track task activities, manage their accounts, and receive email notifications for important actions.

It uses a **Microservices Architecture with RabbitMQ** to handle notification-related operations through three independent services.

## Features

### 1. Authentication & Security
- User signup, login, and logout using session-based authentication.
- OTP-based account verification.
- Change password functionality.
- Forgot password functionality.
- OTP verification required for password changes.
- Email notifications for security-related activities.

### 2. Task Management
- Create, read, update, and delete tasks.
- Each task contains details such as:
  - Title
  - Description
  - Status
  - Deadline
  - Priority
  - Other relevant task details.
- Email notifications whenever a task is created, updated, or deleted.

### 3. Task History & Tracking

The application maintains a history of task activities, similar to YouTube watch history.

It tracks the following activities:
- Task creation.
- Task updates.
- Task deletion.

Users can:
- View their task history.
- Delete individual task history records.

### 4. Account Management

Users can manage their accounts with the following options:
- Update account details.
- Update email address.
- Deactivate account.
- Recover a deactivated account.
- Delete account.
- Recover a deleted account within the recovery period.

**Soft Account Deletion**

The application uses soft deletion instead of immediately removing user accounts from the database.

After deleting an account, users have a **30-day recovery window** to restore their accounts. After this period, the account can be permanently deleted.

Email notifications are sent whenever users perform important account-related actions.

### 5. Email Notifications

Nodemailer is used to send emails for different application events.

Email notifications include:
- Account verification OTP.
- Task creation, update, and deletion.
- Account details and email updates.
- Account deactivation and recovery.
- Account deletion.
- Password change.
- Forgot password and security-related notifications.

## Microservices Architecture

The application uses RabbitMQ as a message broker to handle communication between the main application and independent notification services.

Notification functionality is divided into three services.

### 1. User Notification Service

Responsible for sending emails related to user account activities:
- Account details updated.
- Email address updated.
- Account deactivated.
- Account recovered.
- Account deleted.

### 2. Task Notification Service

Responsible for sending emails related to task activities:
- Task created.
- Task updated.
- Task deleted.

### 3. Security Notification Service

Responsible for sending security-related emails:
- Account verification OTP.
- Password change OTP.
- Forgot password notifications.
- Password change notifications.

### RabbitMQ Implementation

RabbitMQ is used to manage message communication between the application and notification services.

The application uses two types of exchanges:

- **Direct Exchange:** Routes messages to specific services using routing keys.
- **Topic Exchange:** Routes messages based on routing key patterns.

This separates notification processing from the main application logic and allows each notification service to operate independently.

Docker is used to run and manage RabbitMQ.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime environment |
| Express.js | Backend framework |
| MongoDB | Database |
| RabbitMQ | Message broker |
| Docker | RabbitMQ management |
| Nodemailer | Email notifications |
| Sessions | User authentication |
| OTP | Account and password verification |

## Project Structure

The application consists of the main backend application and three notification services:

- Main Application
- User Notification Service
- Task Notification Service
- Security Notification Service

RabbitMQ handles message routing between the application and the notification services.

## Installation & Setup

Follow these steps to run the application locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)
- [Docker](https://www.docker.com/)
- npm (comes with Node.js)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

### 2. Install Dependencies

Install the dependencies for the main application and each notification service.

```bash
npm install
```

If the services are maintained in separate directories, navigate into each service directory and install its dependencies separately.

```bash
cd <service-directory>
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the required application and service directories.

Configure the required environment variables according to your project setup.

Common configuration values may include:

```env
PORT=
MONGODB_URI=
SESSION_SECRET=

RABBITMQ_URL=

EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASSWORD=
EMAIL_FROM=
```

Make sure to configure the environment variables required by each individual service.

**Note:** Do not commit your `.env` files or expose sensitive credentials in the repository.

### 4. Start RabbitMQ Using Docker

Start RabbitMQ with its management dashboard enabled.

```bash
docker run -d \
  --name rabbitmq \
  -p 5672:5672 \
  -p 15672:15672 \
  rabbitmq:management
```

RabbitMQ management dashboard:

```text
http://localhost:15672
```

Default credentials for the official RabbitMQ management image:

```text
Username: guest
Password: guest
```

For local development only, unless configured otherwise.

### 5. Start MongoDB

Make sure your MongoDB server is running and the connection string is correctly configured in your environment variables.

### 6. Start the Application and Services

Start the main application and all three notification services.

Run the appropriate start command from each service directory.

For example:

```bash
npm start
```

Make sure all services are running and connected to RabbitMQ before testing notification functionality.

*The exact commands depend on the scripts defined in each service's package.json.*

## Usage Instructions

Once the application and all required services are running, you can use the available APIs to interact with the application.

### 1. Create an Account
- Register using the signup functionality.
- Verify your email address using the OTP sent to your email.
- Log in after successful verification.

### 2. Manage Tasks
- Create a new task with its title, description, status, deadline, and priority.
- View your existing tasks.
- Update task information whenever required.
- Delete tasks when they are no longer needed.

Email notifications are triggered for task-related actions.

### 3. Track Task History
- View the history of your task activities.
- Check when tasks were created, updated, or deleted.
- Delete history records when required.

### 4. Manage Your Account
- Update your account information and email address.
- Change your password after OTP verification.
- Use the forgot password functionality when needed.
- Deactivate or delete your account.
- Recover a deleted account within the 30-day recovery period.

### 5. Email Notifications
Email notifications are handled by the respective notification services through RabbitMQ.

Make sure RabbitMQ and all notification services are running to receive the corresponding emails.

## Key Highlights

- Session-based authentication.
- OTP-based account verification.
- Complete task CRUD operations.
- Task activity history and tracking.
- Soft account deletion with a 30-day recovery window.
- Account recovery and management.
- Automated email notifications.
- Microservices architecture using RabbitMQ.
- Direct and Topic Exchange implementation.
- Independent notification services.

