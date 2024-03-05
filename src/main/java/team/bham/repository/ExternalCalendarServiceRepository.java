package team.bham.repository;

import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;
import team.bham.domain.ExternalCalendarService;

/**
 * Spring Data JPA repository for the ExternalCalendarService entity.
 */
@SuppressWarnings("unused")
@Repository
public interface ExternalCalendarServiceRepository extends JpaRepository<ExternalCalendarService, Long> {}
