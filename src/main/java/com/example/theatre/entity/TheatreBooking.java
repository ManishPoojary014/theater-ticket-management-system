
package com.example.theatre.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.math.BigDecimal;

@Entity
@Table(name = "theatre_bookings")
public class TheatreBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer bookingId;

    @Column(nullable = false, length = 100)
    private String customerName;

    @Column(nullable = false, length = 100)
    private String movieName;

    @Column(nullable = false)
    private LocalDate showDate;

    @Column(nullable = false, length = 20)
    private String showTime;

    @Column(nullable = false)
    private Integer seatsBooked;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal ticketPrice;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalAmount;

    // Default constructor
    public TheatreBooking() {
    }

    // Getter and Setter for Booking ID
    public Integer getBookingId() {
        return bookingId;
    }

    public void setBookingId(Integer id) {
        bookingId = id;
    }

    // Getter and Setter for Customer Name
    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String v) {
        customerName = v;
    }

    // Getter and Setter for Movie Name
    public String getMovieName() {
        return movieName;
    }

    public void setMovieName(String v) {
        movieName = v;
    }

    // Getter and Setter for Show Date
    public LocalDate getShowDate() {
        return showDate;
    }

    public void setShowDate(LocalDate v) {
        showDate = v;
    }

    // Getter and Setter for Show Time
    public String getShowTime() {
        return showTime;
    }

    public void setShowTime(String v) {
        showTime = v;
    }

    // Getter and Setter for Seats Booked
    public Integer getSeatsBooked() {
        return seatsBooked;
    }

    public void setSeatsBooked(Integer v) {
        seatsBooked = v;
    }
    // Getter and Setter for Ticket Price
    public BigDecimal getTicketPrice() {
    return ticketPrice;
    }

    public void setTicketPrice(BigDecimal v) {
    ticketPrice = v;
    }

    // Getter and Setter for Total Amount
    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal v) {
        totalAmount = v;
    }
}
