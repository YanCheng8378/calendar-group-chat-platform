package team.bham.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;
import javax.persistence.*;
import javax.validation.constraints.*;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A VoteOption.
 */
@Entity
@Table(name = "vote_option")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class VoteOption implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "option_id")
    private Long optionId;

    @NotNull
    @Column(name = "option_text", nullable = false)
    private String optionText;

    @OneToMany(mappedBy = "voteOption")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "user", "voteOption" }, allowSetters = true)
    private Set<Vote> votes = new HashSet<>();

    @ManyToOne
    @JsonIgnoreProperties(value = { "voteOptions", "user" }, allowSetters = true)
    private Poll poll;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public VoteOption id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getOptionId() {
        return this.optionId;
    }

    public VoteOption optionId(Long optionId) {
        this.setOptionId(optionId);
        return this;
    }

    public void setOptionId(Long optionId) {
        this.optionId = optionId;
    }

    public String getOptionText() {
        return this.optionText;
    }

    public VoteOption optionText(String optionText) {
        this.setOptionText(optionText);
        return this;
    }

    public void setOptionText(String optionText) {
        this.optionText = optionText;
    }

    public Set<Vote> getVotes() {
        return this.votes;
    }

    public void setVotes(Set<Vote> votes) {
        if (this.votes != null) {
            this.votes.forEach(i -> i.setVoteOption(null));
        }
        if (votes != null) {
            votes.forEach(i -> i.setVoteOption(this));
        }
        this.votes = votes;
    }

    public VoteOption votes(Set<Vote> votes) {
        this.setVotes(votes);
        return this;
    }

    public VoteOption addVote(Vote vote) {
        this.votes.add(vote);
        vote.setVoteOption(this);
        return this;
    }

    public VoteOption removeVote(Vote vote) {
        this.votes.remove(vote);
        vote.setVoteOption(null);
        return this;
    }

    public Poll getPoll() {
        return this.poll;
    }

    public void setPoll(Poll poll) {
        this.poll = poll;
    }

    public VoteOption poll(Poll poll) {
        this.setPoll(poll);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof VoteOption)) {
            return false;
        }
        return id != null && id.equals(((VoteOption) o).id);
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "VoteOption{" +
            "id=" + getId() +
            ", optionId=" + getOptionId() +
            ", optionText='" + getOptionText() + "'" +
            "}";
    }
}
