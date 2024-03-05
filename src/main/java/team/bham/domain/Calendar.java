package team.bham.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;
import javax.persistence.*;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;
import team.bham.domain.enumeration.CalendarType;

/**
 * A Calendar.
 */
@Entity
@Table(name = "calendar")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Calendar implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(name = "calendar_type")
    private CalendarType calendarType;

    @OneToMany(mappedBy = "calendar")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "location", "users", "calendar", "eventTag", "group" }, allowSetters = true)
    private Set<Event> events = new HashSet<>();

    @OneToMany(mappedBy = "calendar")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "events", "calendar" }, allowSetters = true)
    private Set<EventTag> eventTags = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Calendar id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public CalendarType getCalendarType() {
        return this.calendarType;
    }

    public Calendar calendarType(CalendarType calendarType) {
        this.setCalendarType(calendarType);
        return this;
    }

    public void setCalendarType(CalendarType calendarType) {
        this.calendarType = calendarType;
    }

    public Set<Event> getEvents() {
        return this.events;
    }

    public void setEvents(Set<Event> events) {
        if (this.events != null) {
            this.events.forEach(i -> i.setCalendar(null));
        }
        if (events != null) {
            events.forEach(i -> i.setCalendar(this));
        }
        this.events = events;
    }

    public Calendar events(Set<Event> events) {
        this.setEvents(events);
        return this;
    }

    public Calendar addEvent(Event event) {
        this.events.add(event);
        event.setCalendar(this);
        return this;
    }

    public Calendar removeEvent(Event event) {
        this.events.remove(event);
        event.setCalendar(null);
        return this;
    }

    public Set<EventTag> getEventTags() {
        return this.eventTags;
    }

    public void setEventTags(Set<EventTag> eventTags) {
        if (this.eventTags != null) {
            this.eventTags.forEach(i -> i.setCalendar(null));
        }
        if (eventTags != null) {
            eventTags.forEach(i -> i.setCalendar(this));
        }
        this.eventTags = eventTags;
    }

    public Calendar eventTags(Set<EventTag> eventTags) {
        this.setEventTags(eventTags);
        return this;
    }

    public Calendar addEventTag(EventTag eventTag) {
        this.eventTags.add(eventTag);
        eventTag.setCalendar(this);
        return this;
    }

    public Calendar removeEventTag(EventTag eventTag) {
        this.eventTags.remove(eventTag);
        eventTag.setCalendar(null);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Calendar)) {
            return false;
        }
        return id != null && id.equals(((Calendar) o).id);
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Calendar{" +
            "id=" + getId() +
            ", calendarType='" + getCalendarType() + "'" +
            "}";
    }
}
