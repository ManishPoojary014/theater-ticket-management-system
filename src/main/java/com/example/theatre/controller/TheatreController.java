
package com.example.theatre.controller;

import com.example.theatre.dto.TheatreBookingDTO;
import com.example.theatre.service.TheatreService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/theatre-bookings")
@CrossOrigin
public class TheatreController {

    private final TheatreService service;

    public TheatreController(TheatreService service) {
        this.service = service;
    }

    // Get all bookings
    @GetMapping
    public List<TheatreBookingDTO> all() {
        return service.getAll();
    }

    // Get booking by ID
    @GetMapping("/{id}")
    public TheatreBookingDTO get(@PathVariable Integer id) {
        return service.getById(id);
    }

    // Add new booking
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TheatreBookingDTO add(
            @Valid @RequestBody TheatreBookingDTO dto) {
        return service.create(dto);
    }

    // Update booking
    @PutMapping("/{id}")
    public ResponseEntity<TheatreBookingDTO> update(
            @PathVariable Integer id,
            @Valid @RequestBody TheatreBookingDTO dto) {

        TheatreBookingDTO updated = service.update(id, dto);
        return ResponseEntity.ok(updated);
    }

    // Delete booking
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }

    // Report by date
    @GetMapping("/reports/date")
    public List<TheatreBookingDTO> byDate(
            @RequestParam LocalDate showDate) {
        return service.byDate(showDate);
    }

    // Report by movie
    @GetMapping("/reports/movie")
    public List<TheatreBookingDTO> byMovie(
            @RequestParam String movieName) {
        return service.byMovie(movieName);
    }

    // Report by customer
    @GetMapping("/reports/customer")
    public List<TheatreBookingDTO> byCustomer(
            @RequestParam String customerName) {
        return service.byCustomer(customerName);
    }
}
