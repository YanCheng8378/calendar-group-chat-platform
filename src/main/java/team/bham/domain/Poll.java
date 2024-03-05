package team.bham.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import javax.persistence.*;
import javax.validation.constraints.*;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A Poll.
 */
@Entity
@Table(name = "poll")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Poll implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "poll_id")
    private Long pollId;

    @NotNull
    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "description")
    private String description;

    @Column(name = "start_time")
    private Instant startTime;

    @Column(name = "end_time")
    private Instant endTime;

    @OneToMany(mappedBy = "poll")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "votes", "poll" }, allowSetters = true)
    private Set<VoteOption> voteOptions = new HashSet<>();

    @ManyToOne
    @JsonIgnoreProperties(
        value = { "calendar", "externalCalendarService", "location", "friends", "userGroups", "friendOfs", "events" },
        allowSetters = true
    )
    private AppUser user;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Poll id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getPollId() {
        return this.pollId;
    }

    public Poll pollId(Long pollId) {
        this.setPollId(pollId);
        return this;
    }

    public void setPollId(Long pollId) {
        this.pollId = pollId;
    }

    public String getTitle() {
        return this.title;
    }

    public Poll title(String title) {
        this.setTitle(title);
        return this;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return this.description;
    }

    public Poll description(String description) {
        this.setDescription(description);
        return this;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Instant getStartTime() {
        return this.startTime;
    }

    public Poll startTime(Instant startTime) {
        this.setStartTime(startTime);
        return this;
    }

    public void setStartTime(Instant startTime) {
        this.startTime = startTime;
    }

    public Instant getEndTime() {
        return this.endTime;
    }

    public Poll endTime(Instant endTime) {
        this.setEndTime(endTime);
        return this;
    }

    public void setEndTime(Instant endTime) {
        this.endTime = endTime;
    }

    public Set<VoteOption> getVoteOptions() {
        return this.voteOptions;
    }

    public void setVoteOptions(Set<VoteOption> voteOptions) {
        if (this.voteOptions != null) {
            this.voteOptions.forEach(i -> i.setPoll(null));
        }
        if (voteOptions != null) {
            voteOptions.forEach(i -> i.setPoll(this));
        }
        this.voteOptions = voteOptions;
    }

    public Poll voteOptions(Set<VoteOption> voteOptions) {
        this.setVoteOptions(voteOptions);
        return this;
    }

    public Poll addVoteOption(VoteOption voteOption) {
        this.voteOptions.add(voteOption);
        voteOption.setPoll(this);
        return this;
    }

    public Poll removeVoteOption(VoteOption voteOption) {
        this.voteOptions.remove(voteOption);
        voteOption.setPoll(null);
        return this;
    }

    public AppUser getUser() {
        return this.user;
    }

    public void setUser(AppUser appUser) {
        this.user = appUser;
    }

    public Poll user(AppUser appUser) {
        this.setUser(appUser);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Poll)) {
            return false;
        }
        return id != null && id.equals(((Poll) o).id);
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Poll{" +
            "id=" + getId() +
            ", pollId=" + getPollId() +
            ", title='" + getTitle() + "'" +
            ", description='" + getDescription() + "'" +
            ", startTime='" + getStartTime() + "'" +
            ", endTime='" + getEndTime() + "'" +
            "}";
    }
}
