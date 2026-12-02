# 🎬 Theatre Ticket Booking Management System

A web-based application developed using **Java, Spring Boot, MySQL, HTML, CSS, and JavaScript** to manage theatre ticket bookings.

## 🌐 Live Demo

[Visit Live Website](https://theater-ticket-management-system-production.up.railway.app)

## 📸 Screenshots

1.Dashboard Image : 


<img width="1917" height="962" alt="dashboard" src="https://github.com/user-attachments/assets/992ebede-57f7-4da3-be86-d8d89943330f" />


https://github.com/ManishPoojary014/theater-ticket-management-system/blob/main/dashboard.png

2.Add Record :

<img width="437" height="865" alt="add-record" src="https://github.com/user-attachments/assets/527dfb27-58d8-436d-9226-19acfc4708e3" />

https://github.com/ManishPoojary014/theater-ticket-management-system/blob/main/add-record.png

3.Update Record : 

<img width="411" height="725" alt="edit-record" src="https://github.com/user-attachments/assets/34f0dad4-4d7a-48fc-b389-b6a55fd78dfc" />


https://github.com/ManishPoojary014/theater-ticket-management-system/blob/main/edit-record.png

4.Delete a Record : 


<img width="1108" height="805" alt="delete_record" src="https://github.com/user-attachments/assets/71f84ca8-353d-44ef-b5ae-ad6b22de3b3f" />



https://github.com/ManishPoojary014/theater-ticket-management-system/blob/main/delete_record.png

6.Search By Date :

<img width="861" height="697" alt="search-by-date" src="https://github.com/user-attachments/assets/3462c148-8f50-432d-9c0a-78c58be860c7" />


https://github.com/ManishPoojary014/theater-ticket-management-system/blob/main/search-by-date.png

7.Search By Movie :

<img width="870" height="635" alt="search-by-movie" src="https://github.com/user-attachments/assets/5a1a0e43-1b24-43a2-96cb-5db24fa04a71" />

https://github.com/ManishPoojary014/theater-ticket-management-system/blob/main/search-by-movie.png

8.Search By Customer : 

<img width="848" height="567" alt="Search-By-Customer" src="https://github.com/user-attachments/assets/f33a6b2c-f69f-45a4-a04d-f4389461eb12" />

## ✨ Features

- Add, view, update and delete bookings.
- Search and filter booking records.
- Automatically calculate total ticket amount.
- Store booking details in MySQL.
- Simple and user-friendly interface.

## 🛠️ Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Java, Spring Boot, Spring Data JPA
- **Database:** MySQL
- **Tools:** VS Code, Maven, Postman, Git, GitHub
- **Deployment:** Railway

## 🔗 REST API Endpoints

Base URL: `/api/v1/theatre-bookings`

| Method | Endpoint | Operation |
|---|---|---|
| GET | `/` | View all bookings |
| GET | `/{id}` | View booking by ID |
| POST | `/` | Add booking |
| PUT | `/{id}` | Update booking |
| DELETE | `/{id}` | Delete booking |

## 🗄️ Database

Database name: `theatre_booking_db`

Stores customer name, movie name, show date, show time, seats booked and total amount.

## 🚀 Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/ManishPoojary014/theater-ticket-management-system.git
   ```

2. Create the MySQL database:

   ```sql
   CREATE DATABASE theatre_booking_db;
   ```

3. Configure `DB_URL`, `DB_USERNAME` and `DB_PASSWORD` environment variables.

4. Run the application:

   ```bash
   mvn spring-boot:run
   ```

5. Open `http://localhost:8080`.

## ☁️ Deployment

Deployed on **Railway** with Spring Boot and MySQL.

## 👨‍💻 Developer

**Manish Poojary**

- [GitHub](https://github.com/ManishPoojary014)
- [LinkedIn](https://linkedin.com/in/manish-poojary-3b6b30368/)



https://github.com/ManishPoojary014/theater-ticket-management-system/blob/main/Search-By-Customer.png
