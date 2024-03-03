package team.bham.repository;

import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;
import team.bham.domain.EventTag;

/**
 * Spring Data JPA repository for the EventTag entity.
 */
@SuppressWarnings("unused")
@Repository
public interface EventTagRepository extends JpaRepository<EventTag, Long> {}
