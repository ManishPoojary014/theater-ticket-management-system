# Theatre Ticket Booking Management System

## Project Overview

The Theatre Ticket Booking Management System is a web-based application developed using Java Spring Boot and MySQL. It helps manage theatre ticket bookings easily. Users can add, view, update, delete and search booking records through a simple and user-friendly interface.

**Live Demo:**
[Visit Live Website](https://theater-ticket-management-system-production.up.railway.app)

## Features

- Create new theatre ticket bookings.
- View all booking records.
- Update existing booking details.
- Delete bookings with confirmation.
- Search bookings by ID.
- Filter bookings by date, movie name and customer name.
- Search visible booking records.
- Automatically calculate the total ticket price.
- Display total bookings, tickets booked and revenue.
- Prevent booking dates in the past.
- Store booking information in a MySQL database.
- Responsive user interface.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript
- Bootstrap 5

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- Maven
- REST API

**Database**
- MySQL

**Tools**
- VS Code
- Eclipse IDE
- MySQL Workbench
- Postman
- Git and GitHub
- Railway

## Project Structure

```text
theater-seat-booking/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/theatre/
│       │       ├── controller/
│       │       ├── entity/
│       │       ├── repository/
│       │       └── ...
│       │
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── css/
│           │   └── js/
│           └── application.properties
│
├── screenshots/
├── pom.xml
└── README.md
```

## Booking Details

The system manages the following information:

| Field | Description |
|---|---|
| Booking ID | Unique booking identification |
| Customer Name | Name of the customer |
| Movie Name | Selected movie |
| Show Date | Date of the show |
| Show Time | Time of the show |
| Seats Booked | Number of tickets |
| Total Amount | Total booking amount |

## Validation Rules

The project uses frontend validation and backend validation to reduce invalid booking details.

- Customer name is required.
- Movie name is required.
- Show date is required.
- Previous show dates are not allowed.
- Show time is required.
- Number of seats must be between 1 and 100.
- The number of seats must be at least 1.

## Database Setup

1. Install MySQL on your system.
2. Create a database named `theatre_booking_db`.

```sql
CREATE DATABASE theatre_booking_db;
```

3. Configure the database connection using environment variables.

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

4. Set the following environment variables for your local MySQL database:

```text
DB_URL=jdbc:mysql://localhost:3306/theatre_booking_db
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```

5. Hibernate automatically updates the database tables using the configured JPA setting.

**Note:** Do not upload actual database passwords or sensitive information to GitHub.

## How to Run the Project

1. Clone the GitHub repository.

```bash
git clone https://github.com/ManishPoojary014/theater-ticket-management-system.git
```

2. Open the project in VS Code or Eclipse.
3. Make sure Java 17 and Maven are installed.
4. Create the MySQL database named `theatre_booking_db`.
5. Configure the database environment variables.
6. Open the terminal in the project folder.
7. Run the application.

```bash
mvn spring-boot:run
```

8. Open your browser and visit:

```text
http://localhost:8080
```

## API Endpoints

**Base URL:** `/api/v1/theatre-bookings`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/theatre-bookings` | Get all bookings |
| GET | `/api/v1/theatre-bookings/{id}` | Get booking by ID |
| POST | `/api/v1/theatre-bookings` | Create a new booking |
| PUT | `/api/v1/theatre-bookings/{id}` | Update booking |
| DELETE | `/api/v1/theatre-bookings/{id}` | Delete booking |

## Screenshots

### 1. Dashboard

<img width="1917" height="962" alt="dashboard" src="https://github.com/user-attachments/assets/abdf094a-0174-4035-9eed-1b2940f6fa3e" />


### 2. Create Booking

<img width="437" height="865" alt="add-record" src="https://github.com/user-attachments/assets/ae1d5fdf-aaaa-456b-8837-26155701c06b" />


### 3. Edit Records

<img width="411" height="725" alt="edit-record" src="https://github.com/user-attachments/assets/10f54832-b803-4225-8fc2-c7da177c4f7d" />


### 4. Search By Date 

<img width="861" height="697" alt="search-by-date" src="https://github.com/user-attachments/assets/9fd41703-23b4-4a6e-a940-c4a25be0e193" />


### 5. Search By Movie

<img width="870" height="635" alt="search-by-movie" src="https://github.com/user-attachments/assets/0f23d8d9-ba40-4d70-8b39-0cc8c124b2bf" />


### 6. Search By Customer

<img width="848" height="567" alt="Search-By-Customer" src="https://github.com/user-attachments/assets/34e467ce-1ba0-4c23-b4f6-bbaa0603e5b2" />


## Deployment

The application is deployed using **Railway**.

**Live Website:** https://theater-ticket-management-system-production.up.railway.app

The application uses Railway MySQL for storing booking records.

## Author

**Manish Poojary**

- Course: B.E. Computer Science and Engineering
- USN: 4AL24CS119
- GitHub: https://github.com/ManishPoojary014
- LinkedIn: https://linkedin.com/in/manish-poojary-3b6b30368/

