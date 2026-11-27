package com.securesight.repository;

import com.securesight.model.Finding;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FindingRepository extends MongoRepository<Finding, String> {
    List<Finding> findBySeverity(String severity);
    List<Finding> findByStatus(String status);
    List<Finding> findByCommitSha(String commitSha);
}
