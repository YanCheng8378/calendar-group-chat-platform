package team.bham.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;
import javax.persistence.*;
import javax.validation.constraints.*;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;
import team.bham.domain.enumeration.ActivityType;

/**
 * A UserGroup.
 */
@Entity
@Table(name = "user_group")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class UserGroup implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Size(min = 1, max = 80)
    @Column(name = "name", length = 80, nullable = false)
    private String name;

    @Size(max = 500)
    @Column(name = "description", length = 500)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(name = "activity_type")
    private ActivityType activityType;

    @JsonIgnoreProperties(value = { "events", "eventTags" }, allowSetters = true)
    @OneToOne
    @JoinColumn(unique = true)
    private Calendar calendar;

    @JsonIgnoreProperties(
        value = { "calendar", "externalCalendarService", "location", "friends", "userGroups", "friendOfs", "events" },
        allowSetters = true
    )
    @OneToOne
    @JoinColumn(unique = true)
    private AppUser admin;

    @OneToMany(mappedBy = "group")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "location", "users", "calendar", "eventTag", "group" }, allowSetters = true)
    private Set<Event> events = new HashSet<>();

    @ManyToMany
    @JoinTable(
        name = "rel_user_group__user",
        joinColumns = @JoinColumn(name = "user_group_id"),
        inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(
        value = { "calendar", "externalCalendarService", "location", "friends", "userGroups", "friendOfs", "events" },
        allowSetters = true
    )
    private Set<AppUser> users = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public UserGroup id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return this.name;
    }

    public UserGroup name(String name) {
        this.setName(name);
        return this;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return this.description;
    }

    public UserGroup description(String description) {
        this.setDescription(description);
        return this;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public ActivityType getActivityType() {
        return this.activityType;
    }

    public UserGroup activityType(ActivityType activityType) {
        this.setActivityType(activityType);
        return this;
    }

    public void setActivityType(ActivityType activityType) {
        this.activityType = activityType;
    }

    public Calendar getCalendar() {
        return this.calendar;
    }

    public void setCalendar(Calendar calendar) {
        this.calendar = calendar;
    }

    public UserGroup calendar(Calendar calendar) {
        this.setCalendar(calendar);
        return this;
    }

    public AppUser getAdmin() {
        return this.admin;
    }

    public void setAdmin(AppUser appUser) {
        this.admin = appUser;
    }

    public UserGroup admin(AppUser appUser) {
        this.setAdmin(appUser);
        return this;
    }

    public Set<Event> getEvents() {
        return this.events;
    }

    public void setEvents(Set<Event> events) {
        if (this.events != null) {
            this.events.forEach(i -> i.setGroup(null));
        }
        if (events != null) {
            events.forEach(i -> i.setGroup(this));
        }
        this.events = events;
    }

    public UserGroup events(Set<Event> events) {
        this.setEvents(events);
        return this;
    }

    public UserGroup addEvent(Event event) {
        this.events.add(event);
        event.setGroup(this);
        return this;
    }

    public UserGroup removeEvent(Event event) {
        this.events.remove(event);
        event.setGroup(null);
        return this;
    }

    public Set<AppUser> getUsers() {
        return this.users;
    }

    public void setUsers(Set<AppUser> appUsers) {
        this.users = appUsers;
    }

    public UserGroup users(Set<AppUser> appUsers) {
        this.setUsers(appUsers);
        return this;
    }

    public UserGroup addUser(AppUser appUser) {
        this.users.add(appUser);
        appUser.getUserGroups().add(this);
        return this;
    }

    public UserGroup removeUser(AppUser appUser) {
        this.users.remove(appUser);
        appUser.getUserGroups().remove(this);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof UserGroup)) {
            return false;
        }
        return id != null && id.equals(((UserGroup) o).id);
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "UserGroup{" +
            "id=" + getId() +
            ", name='" + getName() + "'" +
            ", description='" + getDescription() + "'" +
            ", activityType='" + getActivityType() + "'" +
            "}";
    }
}
