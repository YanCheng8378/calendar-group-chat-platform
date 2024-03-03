package team.bham.repository;

import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import org.hibernate.annotations.QueryHints;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import team.bham.domain.UserGroup;

/**
 * Utility repository to load bag relationships based on https://vladmihalcea.com/hibernate-multiplebagfetchexception/
 */
public class UserGroupRepositoryWithBagRelationshipsImpl implements UserGroupRepositoryWithBagRelationships {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<UserGroup> fetchBagRelationships(Optional<UserGroup> userGroup) {
        return userGroup.map(this::fetchUsers);
    }

    @Override
    public Page<UserGroup> fetchBagRelationships(Page<UserGroup> userGroups) {
        return new PageImpl<>(fetchBagRelationships(userGroups.getContent()), userGroups.getPageable(), userGroups.getTotalElements());
    }

    @Override
    public List<UserGroup> fetchBagRelationships(List<UserGroup> userGroups) {
        return Optional.of(userGroups).map(this::fetchUsers).orElse(Collections.emptyList());
    }

    UserGroup fetchUsers(UserGroup result) {
        return entityManager
            .createQuery(
                "select userGroup from UserGroup userGroup left join fetch userGroup.users where userGroup is :userGroup",
                UserGroup.class
            )
            .setParameter("userGroup", result)
            .setHint(QueryHints.PASS_DISTINCT_THROUGH, false)
            .getSingleResult();
    }

    List<UserGroup> fetchUsers(List<UserGroup> userGroups) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, userGroups.size()).forEach(index -> order.put(userGroups.get(index).getId(), index));
        List<UserGroup> result = entityManager
            .createQuery(
                "select distinct userGroup from UserGroup userGroup left join fetch userGroup.users where userGroup in :userGroups",
                UserGroup.class
            )
            .setParameter("userGroups", userGroups)
            .setHint(QueryHints.PASS_DISTINCT_THROUGH, false)
            .getResultList();
        Collections.sort(result, (o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
