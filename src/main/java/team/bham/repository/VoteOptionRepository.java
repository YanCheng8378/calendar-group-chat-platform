package team.bham.repository;

import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;
import team.bham.domain.VoteOption;

/**
 * Spring Data JPA repository for the VoteOption entity.
 */
@SuppressWarnings("unused")
@Repository
public interface VoteOptionRepository extends JpaRepository<VoteOption, Long> {}
