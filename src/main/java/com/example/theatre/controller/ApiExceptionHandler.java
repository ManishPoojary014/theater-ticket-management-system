package com.example.theatre.controller;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;
import java.util.LinkedHashMap;
import java.util.Map;
@RestControllerAdvice
public class ApiExceptionHandler {
 @ExceptionHandler(MethodArgumentNotValidException.class)
 public ResponseEntity<Map<String,String>> validation(MethodArgumentNotValidException ex){
  Map<String,String> body=new LinkedHashMap<>(); body.put("error","Validation failed");
  body.put("message",ex.getBindingResult().getFieldErrors().stream().map(e->e.getField()+": "+e.getDefaultMessage()).findFirst().orElse("Invalid input"));
  return ResponseEntity.badRequest().body(body);
 }
 @ExceptionHandler(ResponseStatusException.class)
 public ResponseEntity<Map<String,String>> status(ResponseStatusException ex){
  Map<String,String> b=new LinkedHashMap<>();b.put("error",ex.getReason());
  return ResponseEntity.status(ex.getStatusCode()).body(b);
 }
 @ExceptionHandler(Exception.class)
 public ResponseEntity<Map<String,String>> other(Exception ex){
  Map<String,String> b=new LinkedHashMap<>();b.put("error","Server error");b.put("message",ex.getMessage());
  return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(b);
 }
}
