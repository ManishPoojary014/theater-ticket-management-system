package com.example.theatre.service;
import com.example.theatre.dto.TheatreBookingDTO;
import java.time.LocalDate;
import java.util.List;
public interface TheatreService {
 List<TheatreBookingDTO> getAll();
 TheatreBookingDTO getById(Integer id);
 TheatreBookingDTO create(TheatreBookingDTO dto);
 TheatreBookingDTO update(Integer id, TheatreBookingDTO dto);
 void delete(Integer id);
 List<TheatreBookingDTO> byDate(LocalDate date);
 List<TheatreBookingDTO> byMovie(String movie);
 List<TheatreBookingDTO> byCustomer(String customer);
}
