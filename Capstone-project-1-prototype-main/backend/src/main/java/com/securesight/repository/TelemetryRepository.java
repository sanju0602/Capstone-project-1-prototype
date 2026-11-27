package com.securesight.repository;

import com.securesight.model.TelemetryRecord;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TelemetryRepository extends MongoRepository<TelemetryRecord, String> {
    List<TelemetryRecord> findByRepositoryOrderByTimestampDesc(String repository);
}
