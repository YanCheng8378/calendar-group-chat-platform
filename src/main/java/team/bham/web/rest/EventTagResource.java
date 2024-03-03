package team.bham.web.rest;

import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import team.bham.domain.EventTag;
import team.bham.repository.EventTagRepository;
import team.bham.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link team.bham.domain.EventTag}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class EventTagResource {

    private final Logger log = LoggerFactory.getLogger(EventTagResource.class);

    private static final String ENTITY_NAME = "eventTag";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final EventTagRepository eventTagRepository;

    public EventTagResource(EventTagRepository eventTagRepository) {
        this.eventTagRepository = eventTagRepository;
    }

    /**
     * {@code POST  /event-tags} : Create a new eventTag.
     *
     * @param eventTag the eventTag to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new eventTag, or with status {@code 400 (Bad Request)} if the eventTag has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/event-tags")
    public ResponseEntity<EventTag> createEventTag(@RequestBody EventTag eventTag) throws URISyntaxException {
        log.debug("REST request to save EventTag : {}", eventTag);
        if (eventTag.getId() != null) {
            throw new BadRequestAlertException("A new eventTag cannot already have an ID", ENTITY_NAME, "idexists");
        }
        EventTag result = eventTagRepository.save(eventTag);
        return ResponseEntity
            .created(new URI("/api/event-tags/" + result.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, result.getId().toString()))
            .body(result);
    }

    /**
     * {@code PUT  /event-tags/:id} : Updates an existing eventTag.
     *
     * @param id the id of the eventTag to save.
     * @param eventTag the eventTag to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated eventTag,
     * or with status {@code 400 (Bad Request)} if the eventTag is not valid,
     * or with status {@code 500 (Internal Server Error)} if the eventTag couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/event-tags/{id}")
    public ResponseEntity<EventTag> updateEventTag(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody EventTag eventTag
    ) throws URISyntaxException {
        log.debug("REST request to update EventTag : {}, {}", id, eventTag);
        if (eventTag.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, eventTag.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!eventTagRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        EventTag result = eventTagRepository.save(eventTag);
        return ResponseEntity
            .ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, eventTag.getId().toString()))
            .body(result);
    }

    /**
     * {@code PATCH  /event-tags/:id} : Partial updates given fields of an existing eventTag, field will ignore if it is null
     *
     * @param id the id of the eventTag to save.
     * @param eventTag the eventTag to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated eventTag,
     * or with status {@code 400 (Bad Request)} if the eventTag is not valid,
     * or with status {@code 404 (Not Found)} if the eventTag is not found,
     * or with status {@code 500 (Internal Server Error)} if the eventTag couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/event-tags/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<EventTag> partialUpdateEventTag(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody EventTag eventTag
    ) throws URISyntaxException {
        log.debug("REST request to partial update EventTag partially : {}, {}", id, eventTag);
        if (eventTag.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, eventTag.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!eventTagRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<EventTag> result = eventTagRepository
            .findById(eventTag.getId())
            .map(existingEventTag -> {
                if (eventTag.getName() != null) {
                    existingEventTag.setName(eventTag.getName());
                }
                if (eventTag.getColour() != null) {
                    existingEventTag.setColour(eventTag.getColour());
                }

                return existingEventTag;
            })
            .map(eventTagRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, eventTag.getId().toString())
        );
    }

    /**
     * {@code GET  /event-tags} : get all the eventTags.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of eventTags in body.
     */
    @GetMapping("/event-tags")
    public List<EventTag> getAllEventTags() {
        log.debug("REST request to get all EventTags");
        return eventTagRepository.findAll();
    }

    /**
     * {@code GET  /event-tags/:id} : get the "id" eventTag.
     *
     * @param id the id of the eventTag to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the eventTag, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/event-tags/{id}")
    public ResponseEntity<EventTag> getEventTag(@PathVariable Long id) {
        log.debug("REST request to get EventTag : {}", id);
        Optional<EventTag> eventTag = eventTagRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(eventTag);
    }

    /**
     * {@code DELETE  /event-tags/:id} : delete the "id" eventTag.
     *
     * @param id the id of the eventTag to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/event-tags/{id}")
    public ResponseEntity<Void> deleteEventTag(@PathVariable Long id) {
        log.debug("REST request to delete EventTag : {}", id);
        eventTagRepository.deleteById(id);
        return ResponseEntity
            .noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
