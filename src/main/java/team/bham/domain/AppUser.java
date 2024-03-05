package team.bham.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;
import javax.persistence.*;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;
import team.bham.domain.enumeration.TransportType;

/**
 * A AppUser.
 */
@Entity
@Table(name = "app_user")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class AppUser implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "name")
    private String name;

    @Column(name = "password")
    private String password;

    @Lob
    @Column(name = "icon")
    private byte[] icon;

    @Column(name = "icon_content_type")
    private String iconContentType;

    @Enumerated(EnumType.STRING)
    @Column(name = "transport_type")
    private TransportType transportType;

    @JsonIgnoreProperties(value = { "events", "eventTags" }, allowSetters = true)
    @OneToOne
    @JoinColumn(unique = true)
    private Calendar calendar;

    @OneToOne
    @JoinColumn(unique = true)
    private ExternalCalendarService externalCalendarService;

    @ManyToOne
    private Location location;

    @ManyToMany
    @JoinTable(
        name = "rel_app_user__friend",
        joinColumns = @JoinColumn(name = "app_user_id"),
        inverseJoinColumns = @JoinColumn(name = "friend_id")
    )
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(
        value = { "calendar", "externalCalendarService", "location", "friends", "userGroups", "friendOfs", "events" },
        allowSetters = true
    )
    private Set<AppUser> friends = new HashSet<>();

    @ManyToMany(mappedBy = "users")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "calendar", "admin", "events", "users" }, allowSetters = true)
    private Set<UserGroup> userGroups = new HashSet<>();

    @ManyToMany(mappedBy = "friends")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(
        value = { "calendar", "externalCalendarService", "location", "friends", "userGroups", "friendOfs", "events" },
        allowSetters = true
    )
    private Set<AppUser> friendOfs = new HashSet<>();

    @ManyToMany(mappedBy = "users")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "location", "users", "calendar", "eventTag", "group" }, allowSetters = true)
    private Set<Event> events = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public AppUser id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return this.name;
    }

    public AppUser name(String name) {
        this.setName(name);
        return this;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPassword() {
        return this.password;
    }

    public AppUser password(String password) {
        this.setPassword(password);
        return this;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public byte[] getIcon() {
        return this.icon;
    }

    public AppUser icon(byte[] icon) {
        this.setIcon(icon);
        return this;
    }

    public void setIcon(byte[] icon) {
        this.icon = icon;
    }

    public String getIconContentType() {
        return this.iconContentType;
    }

    public AppUser iconContentType(String iconContentType) {
        this.iconContentType = iconContentType;
        return this;
    }

    public void setIconContentType(String iconContentType) {
        this.iconContentType = iconContentType;
    }

    public TransportType getTransportType() {
        return this.transportType;
    }

    public AppUser transportType(TransportType transportType) {
        this.setTransportType(transportType);
        return this;
    }

    public void setTransportType(TransportType transportType) {
        this.transportType = transportType;
    }

    public Calendar getCalendar() {
        return this.calendar;
    }

    public void setCalendar(Calendar calendar) {
        this.calendar = calendar;
    }

    public AppUser calendar(Calendar calendar) {
        this.setCalendar(calendar);
        return this;
    }

    public ExternalCalendarService getExternalCalendarService() {
        return this.externalCalendarService;
    }

    public void setExternalCalendarService(ExternalCalendarService externalCalendarService) {
        this.externalCalendarService = externalCalendarService;
    }

    public AppUser externalCalendarService(ExternalCalendarService externalCalendarService) {
        this.setExternalCalendarService(externalCalendarService);
        return this;
    }

    public Location getLocation() {
        return this.location;
    }

    public void setLocation(Location location) {
        this.location = location;
    }

    public AppUser location(Location location) {
        this.setLocation(location);
        return this;
    }

    public Set<AppUser> getFriends() {
        return this.friends;
    }

    public void setFriends(Set<AppUser> appUsers) {
        this.friends = appUsers;
    }

    public AppUser friends(Set<AppUser> appUsers) {
        this.setFriends(appUsers);
        return this;
    }

    public AppUser addFriend(AppUser appUser) {
        this.friends.add(appUser);
        appUser.getFriendOfs().add(this);
        return this;
    }

    public AppUser removeFriend(AppUser appUser) {
        this.friends.remove(appUser);
        appUser.getFriendOfs().remove(this);
        return this;
    }

    public Set<UserGroup> getUserGroups() {
        return this.userGroups;
    }

    public void setUserGroups(Set<UserGroup> userGroups) {
        if (this.userGroups != null) {
            this.userGroups.forEach(i -> i.removeUser(this));
        }
        if (userGroups != null) {
            userGroups.forEach(i -> i.addUser(this));
        }
        this.userGroups = userGroups;
    }

    public AppUser userGroups(Set<UserGroup> userGroups) {
        this.setUserGroups(userGroups);
        return this;
    }

    public AppUser addUserGroup(UserGroup userGroup) {
        this.userGroups.add(userGroup);
        userGroup.getUsers().add(this);
        return this;
    }

    public AppUser removeUserGroup(UserGroup userGroup) {
        this.userGroups.remove(userGroup);
        userGroup.getUsers().remove(this);
        return this;
    }

    public Set<AppUser> getFriendOfs() {
        return this.friendOfs;
    }

    public void setFriendOfs(Set<AppUser> appUsers) {
        if (this.friendOfs != null) {
            this.friendOfs.forEach(i -> i.removeFriend(this));
        }
        if (appUsers != null) {
            appUsers.forEach(i -> i.addFriend(this));
        }
        this.friendOfs = appUsers;
    }

    public AppUser friendOfs(Set<AppUser> appUsers) {
        this.setFriendOfs(appUsers);
        return this;
    }

    public AppUser addFriendOf(AppUser appUser) {
        this.friendOfs.add(appUser);
        appUser.getFriends().add(this);
        return this;
    }

    public AppUser removeFriendOf(AppUser appUser) {
        this.friendOfs.remove(appUser);
        appUser.getFriends().remove(this);
        return this;
    }

    public Set<Event> getEvents() {
        return this.events;
    }

    public void setEvents(Set<Event> events) {
        if (this.events != null) {
            this.events.forEach(i -> i.removeUser(this));
        }
        if (events != null) {
            events.forEach(i -> i.addUser(this));
        }
        this.events = events;
    }

    public AppUser events(Set<Event> events) {
        this.setEvents(events);
        return this;
    }

    public AppUser addEvent(Event event) {
        this.events.add(event);
        event.getUsers().add(this);
        return this;
    }

    public AppUser removeEvent(Event event) {
        this.events.remove(event);
        event.getUsers().remove(this);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof AppUser)) {
            return false;
        }
        return id != null && id.equals(((AppUser) o).id);
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "AppUser{" +
            "id=" + getId() +
            ", name='" + getName() + "'" +
            ", password='" + getPassword() + "'" +
            ", icon='" + getIcon() + "'" +
            ", iconContentType='" + getIconContentType() + "'" +
            ", transportType='" + getTransportType() + "'" +
            "}";
    }
}
