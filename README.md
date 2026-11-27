# CampusConnect – Event Management & Registration Portal

CampusConnect is an AngularJS-based web application developed as part of an internship assignment. It allows students to explore upcoming college events and register for them. Administrators can manage events and view participant registrations.

## Features

### Student Features
- View available college events.
- Search and filter events.
- Register for events using a registration form.
- View event details.

### Admin Features
- Add new events.
- Edit existing events.
- Delete events.
- View participant registration details.

### Technical Features
- AngularJS for frontend development.
- Two-way data binding using `ng-model`.
- Directives such as `ng-repeat`, `ng-if`, and `ng-show`.
- Services for organizing API calls.
- `$http` for GET, POST, PUT, and DELETE requests.
- Form validation and error handling.
- JSON Server for mock API and data storage.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- AngularJS
- Node.js
- JSON Server

## Project Structure

```text
campusconnect/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── controllers.js
│   └── services.js
├── db.json
├── package.json
└── README.md
```

## How to Run the Project

### Prerequisites
- Node.js and npm installed on your system.

### Steps

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd campusconnect
```

3. Install the required dependencies:

```bash
npm install
```

4. Start the application:

```bash
npm start
```

5. Open your browser and visit:

```text
http://localhost:3000
```

## API Operations

The application uses JSON Server as a mock backend.

| HTTP Method | Operation | Purpose |
|---|---|---|
| GET | Read | Retrieve event details and registrations |
| POST | Create | Add events and submit registrations |
| PUT | Update | Edit existing event details |
| DELETE | Delete | Remove events |

## Learning Outcomes

- Understanding AngularJS modules, controllers, and services.
- Implementing two-way data binding and directives.
- Performing CRUD operations.
- Integrating APIs using `$http`.
- Handling form validation and API responses.
- Building a functional event management application.

## Project Information

**Project Name:** CampusConnect – Event Management & Registration Portal  
**Framework:** AngularJS  
**Project Type:** Internship Practical Assignment
