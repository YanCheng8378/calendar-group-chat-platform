package team.bham.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import javax.persistence.*;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;
import team.bham.domain.enumeration.SourceType;

/**
 * A Event.
 */
@Entity
@Table(name = "event")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Event implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "name")
    private String name;

    @Column(name = "description")
    private String description;

    @Column(name = "start_time")
    private Instant startTime;

    @Column(name = "end_time")
    private Instant endTime;

    @Column(name = "voting")
    private String voting;

    @Enumerated(EnumType.STRING)
    @Column(name = "import_source")
    private SourceType importSource;

    @Column(name = "import_url")
    private String importUrl;

    @ManyToOne
    private Location location;

    @ManyToMany
    @JoinTable(name = "rel_event__user", joinColumns = @JoinColumn(name = "event_id"), inverseJoinColumns = @JoinColumn(name = "user_id"))
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(
        value = { "calendar", "externalCalendarService", "location", "friends", "userGroups", "friendOfs", "events" },
        allowSetters = true
    )
    private Set<AppUser> users = new HashSet<>();

    @ManyToOne
    @JsonIgnoreProperties(value = { "events", "eventTags" }, allowSetters = true)
    private Calendar calendar;

    @ManyToOne
    @JsonIgnoreProperties(value = { "events", "calendar" }, allowSetters = true)
    private EventTag eventTag;

    @ManyToOne
    @JsonIgnoreProperties(value = { "calendar", "admin", "events", "users" }, allowSetters = true)
    private UserGroup group;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Event id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return this.name;
    }

    public Event name(String name) {
        this.setName(name);
        return this;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return this.description;
    }

    public Event description(String description) {
        this.setDescription(description);
        return this;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Instant getStartTime() {
        return this.startTime;
    }

    public Event startTime(Instant startTime) {
        this.setStartTime(startTime);
        return this;
    }

    public void setStartTime(Instant startTime) {
        this.startTime = startTime;
    }

    public Instant getEndTime() {
        return this.endTime;
    }

    public Event endTime(Instant endTime) {
        this.setEndTime(endTime);
        return this;
    }

    public void setEndTime(Instant endTime) {
        this.endTime = endTime;
    }

    public String getVoting() {
        return this.voting;
    }

    public Event voting(String voting) {
        this.setVoting(voting);
        return this;
    }

    public void setVoting(String voting) {
        this.voting = voting;
    }

    public SourceType getImportSource() {
        return this.importSource;
    }

    public Event importSource(SourceType importSource) {
        this.setImportSource(importSource);
        return this;
    }

    public void setImportSource(SourceType importSource) {
        this.importSource = importSource;
    }

    public String getImportUrl() {
        return this.importUrl;
    }

    public Event importUrl(String importUrl) {
        this.setImportUrl(importUrl);
        return this;
    }

    public void setImportUrl(String importUrl) {
        this.importUrl = importUrl;
    }

    public Location getLocation() {
        return this.location;
    }

    public void setLocation(Location location) {
        this.location = location;
    }

    public Event location(Location location) {
        this.setLocation(location);
        return this;
    }

    public Set<AppUser> getUsers() {
        return this.users;
    }

    public void setUsers(Set<AppUser> appUsers) {
        this.users = appUsers;
    }

    public Event users(Set<AppUser> appUsers) {
        this.setUsers(appUsers);
        return this;
    }

    public Event addUser(AppUser appUser) {
        this.users.add(appUser);
        appUser.getEvents().add(this);
        return this;
    }

    public Event removeUser(AppUser appUser) {
        this.users.remove(appUser);
        appUser.getEvents().remove(this);
        return this;
    }

    public Calendar getCalendar() {
        return this.calendar;
    }

    public void setCalendar(Calendar calendar) {
        this.calendar = calendar;
    }

    public Event calendar(Calendar calendar) {
        this.setCalendar(calendar);
        return this;
    }

    public EventTag getEventTag() {
        return this.eventTag;
    }

    public void setEventTag(EventTag eventTag) {
        this.eventTag = eventTag;
    }

    public Event eventTag(EventTag eventTag) {
        this.setEventTag(eventTag);
        return this;
    }

    public UserGroup getGroup() {
        return this.group;
    }

    public void setGroup(UserGroup userGroup) {
        this.group = userGroup;
    }

    public Event group(UserGroup userGroup) {
        this.setGroup(userGroup);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Event)) {
            return false;
        }
        return id != null && id.equals(((Event) o).id);
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Event{" +
            "id=" + getId() +
            ", name='" + getName() + "'" +
            ", description='" + getDescription() + "'" +
            ", startTime='" + getStartTime() + "'" +
            ", endTime='" + getEndTime() + "'" +
            ", voting='" + getVoting() + "'" +
            ", importSource='" + getImportSource() + "'" +
            ", importUrl='" + getImportUrl() + "'" +
            "}";
    }
}
