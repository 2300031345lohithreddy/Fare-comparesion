package com.fare.fare_backend.controller;

import com.fare.fare_backend.model.FareRecord;
import com.fare.fare_backend.repository.FareRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/fares")
@CrossOrigin(origins = "http://localhost:5174") // allow React frontend
public class FareController {

    @Autowired
    private FareRecordRepository fareRecordRepository;

    // 1️⃣ Compare fares (dummy data)
    @PostMapping("/compare")
    public Map<String, String> compareFares(@RequestBody Map<String, Object> tripDetails) {
        Map<String, String> fares = new HashMap<>();
        fares.put("Uber", "₹250");
        fares.put("Ola", "₹230");
        fares.put("Rapido", "₹180");

        return fares;
    }

    // 2️⃣ Save fare record
    @PostMapping("/save")
    public FareRecord saveFare(@RequestBody FareRecord fareRecord) {
        return fareRecordRepository.save(fareRecord);
    }
}
