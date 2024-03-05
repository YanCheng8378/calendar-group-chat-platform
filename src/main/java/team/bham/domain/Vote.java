package team.bham.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;
import java.time.Instant;
import javax.persistence.*;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A Vote.
 */
@Entity
@Table(name = "vote")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Vote implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "vote_id")
    private Long voteId;

    @Column(name = "voted_at")
    private Instant votedAt;

    @ManyToOne
    @JsonIgnoreProperties(
        value = { "calendar", "externalCalendarService", "location", "friends", "userGroups", "friendOfs", "events" },
        allowSetters = true
    )
    private AppUser user;

    @ManyToOne
    @JsonIgnoreProperties(value = { "votes", "poll" }, allowSetters = true)
    private VoteOption voteOption;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Vote id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getVoteId() {
        return this.voteId;
    }

    public Vote voteId(Long voteId) {
        this.setVoteId(voteId);
        return this;
    }

    public void setVoteId(Long voteId) {
        this.voteId = voteId;
    }

    public Instant getVotedAt() {
        return this.votedAt;
    }

    public Vote votedAt(Instant votedAt) {
        this.setVotedAt(votedAt);
        return this;
    }

    public void setVotedAt(Instant votedAt) {
        this.votedAt = votedAt;
    }

    public AppUser getUser() {
        return this.user;
    }

    public void setUser(AppUser appUser) {
        this.user = appUser;
    }

    public Vote user(AppUser appUser) {
        this.setUser(appUser);
        return this;
    }

    public VoteOption getVoteOption() {
        return this.voteOption;
    }

    public void setVoteOption(VoteOption voteOption) {
        this.voteOption = voteOption;
    }

    public Vote voteOption(VoteOption voteOption) {
        this.setVoteOption(voteOption);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Vote)) {
            return false;
        }
        return id != null && id.equals(((Vote) o).id);
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Vote{" +
            "id=" + getId() +
            ", voteId=" + getVoteId() +
            ", votedAt='" + getVotedAt() + "'" +
            "}";
    }
}
