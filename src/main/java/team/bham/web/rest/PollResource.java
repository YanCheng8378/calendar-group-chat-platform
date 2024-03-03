package team.bham.web.rest;

import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import javax.validation.Valid;
import javax.validation.constraints.NotNull;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import team.bham.domain.Poll;
import team.bham.repository.PollRepository;
import team.bham.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link team.bham.domain.Poll}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class PollResource {

    private final Logger log = LoggerFactory.getLogger(PollResource.class);

    private static final String ENTITY_NAME = "poll";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final PollRepository pollRepository;

    public PollResource(PollRepository pollRepository) {
        this.pollRepository = pollRepository;
    }

    /**
     * {@code POST  /polls} : Create a new poll.
     *
     * @param poll the poll to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new poll, or with status {@code 400 (Bad Request)} if the poll has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/polls")
    public ResponseEntity<Poll> createPoll(@Valid @RequestBody Poll poll) throws URISyntaxException {
        log.debug("REST request to save Poll : {}", poll);
        if (poll.getId() != null) {
            throw new BadRequestAlertException("A new poll cannot already have an ID", ENTITY_NAME, "idexists");
        }
        Poll result = pollRepository.save(poll);
        return ResponseEntity
            .created(new URI("/api/polls/" + result.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, result.getId().toString()))
            .body(result);
    }

    /**
     * {@code PUT  /polls/:id} : Updates an existing poll.
     *
     * @param id the id of the poll to save.
     * @param poll the poll to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated poll,
     * or with status {@code 400 (Bad Request)} if the poll is not valid,
     * or with status {@code 500 (Internal Server Error)} if the poll couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/polls/{id}")
    public ResponseEntity<Poll> updatePoll(@PathVariable(value = "id", required = false) final Long id, @Valid @RequestBody Poll poll)
        throws URISyntaxException {
        log.debug("REST request to update Poll : {}, {}", id, poll);
        if (poll.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, poll.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!pollRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Poll result = pollRepository.save(poll);
        return ResponseEntity
            .ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, poll.getId().toString()))
            .body(result);
    }

    /**
     * {@code PATCH  /polls/:id} : Partial updates given fields of an existing poll, field will ignore if it is null
     *
     * @param id the id of the poll to save.
     * @param poll the poll to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated poll,
     * or with status {@code 400 (Bad Request)} if the poll is not valid,
     * or with status {@code 404 (Not Found)} if the poll is not found,
     * or with status {@code 500 (Internal Server Error)} if the poll couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/polls/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Poll> partialUpdatePoll(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Poll poll
    ) throws URISyntaxException {
        log.debug("REST request to partial update Poll partially : {}, {}", id, poll);
        if (poll.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, poll.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!pollRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Poll> result = pollRepository
            .findById(poll.getId())
            .map(existingPoll -> {
                if (poll.getPollId() != null) {
                    existingPoll.setPollId(poll.getPollId());
                }
                if (poll.getTitle() != null) {
                    existingPoll.setTitle(poll.getTitle());
                }
                if (poll.getDescription() != null) {
                    existingPoll.setDescription(poll.getDescription());
                }
                if (poll.getStartTime() != null) {
                    existingPoll.setStartTime(poll.getStartTime());
                }
                if (poll.getEndTime() != null) {
                    existingPoll.setEndTime(poll.getEndTime());
                }

                return existingPoll;
            })
            .map(pollRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, poll.getId().toString())
        );
    }

    /**
     * {@code GET  /polls} : get all the polls.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of polls in body.
     */
    @GetMapping("/polls")
    public List<Poll> getAllPolls() {
        log.debug("REST request to get all Polls");
        return pollRepository.findAll();
    }

    /**
     * {@code GET  /polls/:id} : get the "id" poll.
     *
     * @param id the id of the poll to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the poll, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/polls/{id}")
    public ResponseEntity<Poll> getPoll(@PathVariable Long id) {
        log.debug("REST request to get Poll : {}", id);
        Optional<Poll> poll = pollRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(poll);
    }

    /**
     * {@code DELETE  /polls/:id} : delete the "id" poll.
     *
     * @param id the id of the poll to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/polls/{id}")
    public ResponseEntity<Void> deletePoll(@PathVariable Long id) {
        log.debug("REST request to delete Poll : {}", id);
        pollRepository.deleteById(id);
        return ResponseEntity
            .noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
