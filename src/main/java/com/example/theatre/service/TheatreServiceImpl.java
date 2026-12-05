
package com.example.theatre.service;

import com.example.theatre.dto.TheatreBookingDTO;
import com.example.theatre.entity.TheatreBooking;
import com.example.theatre.repository.TheatreRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;
import java.math.BigDecimal;

@Service
@Transactional
public class TheatreServiceImpl implements TheatreService {

    private final TheatreRepository repo;

    public TheatreServiceImpl(TheatreRepository repo) {
        this.repo = repo;
    }

    // Convert Entity to DTO
    private TheatreBookingDTO toDto(TheatreBooking e) {

        TheatreBookingDTO d = new TheatreBookingDTO();

        d.setBookingId(e.getBookingId());
        d.setCustomerName(e.getCustomerName());
        d.setMovieName(e.getMovieName());
        d.setShowDate(e.getShowDate());
        d.setShowTime(e.getShowTime());
        d.setSeatsBooked(e.getSeatsBooked());
        d.setTicketPrice(e.getTicketPrice());
        d.setTotalAmount(e.getTotalAmount());

        return d;
    }

    // Convert DTO to Entity
    private TheatreBooking toEntity(TheatreBookingDTO d, TheatreBooking e) {

        e.setCustomerName(d.getCustomerName().trim());
        e.setMovieName(d.getMovieName().trim());
        e.setShowDate(d.getShowDate());
        e.setShowTime(d.getShowTime().trim());
        e.setSeatsBooked(d.getSeatsBooked());

        // Set selected ticket price
BigDecimal ticketPrice = d.getTicketPrice();

if (ticketPrice == null ||
        (ticketPrice.compareTo(BigDecimal.valueOf(150)) != 0 &&
         ticketPrice.compareTo(BigDecimal.valueOf(200)) != 0 &&
         ticketPrice.compareTo(BigDecimal.valueOf(300)) != 0)) {
    throw new ResponseStatusException(
            HttpStatus.BAD_REQUEST,
            "Invalid ticket price"
    );
}

e.setTicketPrice(ticketPrice);

// Calculate total ticket amount
BigDecimal totalAmount = BigDecimal.valueOf(d.getSeatsBooked())
        .multiply(ticketPrice);
e.setTotalAmount(totalAmount);

return e;
}
    // Find booking by ID
    private TheatreBooking find(Integer id) {

        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found: " + id
                ));
    }

    // Get all bookings
    public List<TheatreBookingDTO> getAll() {

        return repo.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // Get booking by ID
    public TheatreBookingDTO getById(Integer id) {

        return toDto(find(id));
    }

    // Create booking
    public TheatreBookingDTO create(TheatreBookingDTO d) {

        TheatreBooking booking = toEntity(d, new TheatreBooking());

        return toDto(repo.save(booking));
    }

    // Update booking
    public TheatreBookingDTO update(Integer id, TheatreBookingDTO d) {

        TheatreBooking booking = find(id);

        toEntity(d, booking);

        return toDto(repo.save(booking));
    }

    // Delete booking
    public void delete(Integer id) {

        repo.delete(find(id));
    }

    // Search bookings by date
    public List<TheatreBookingDTO> byDate(LocalDate date) {

        return repo.findByShowDate(date)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // Search bookings by movie name
    public List<TheatreBookingDTO> byMovie(String movie) {

        return repo.findByMovieNameIgnoreCase(movie.trim())
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // Search bookings by customer name
    public List<TheatreBookingDTO> byCustomer(String customer) {

        return repo.findByCustomerNameIgnoreCase(customer.trim())
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }
}
