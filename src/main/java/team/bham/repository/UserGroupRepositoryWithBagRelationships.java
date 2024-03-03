package team.bham.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import team.bham.domain.UserGroup;

public interface UserGroupRepositoryWithBagRelationships {
    Optional<UserGroup> fetchBagRelationships(Optional<UserGroup> userGroup);

    List<UserGroup> fetchBagRelationships(List<UserGroup> userGroups);

    Page<UserGroup> fetchBagRelationships(Page<UserGroup> userGroups);
}
