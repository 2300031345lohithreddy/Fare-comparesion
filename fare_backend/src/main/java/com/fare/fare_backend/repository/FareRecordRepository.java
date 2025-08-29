package com.fare.fare_backend.repository;

import com.fare.fare_backend.model.FareRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FareRecordRepository extends JpaRepository<FareRecord, Long> {
}
