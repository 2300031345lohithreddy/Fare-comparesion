package com.fare.fare_backend.model;

import jakarta.persistence.*;   // use javax.persistence.* if Spring Boot 2.x
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FareRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String provider;       // Uber, Ola, Rapido
    private double price;          // Fare amount
    private String pickup;         // Pickup location
    private String dropLocation;   // Drop location
    private String tripTime;       // Trip time
    private String city;           // City
}
