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
import team.bham.domain.ExternalCalendarService;
import team.bham.repository.ExternalCalendarServiceRepository;
import team.bham.web.rest.errors.BadRequestAlertException;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link team.bham.domain.ExternalCalendarService}.
 */
@RestController
@RequestMapping("/api")
@Transactional
public class ExternalCalendarServiceResource {

    private final Logger log = LoggerFactory.getLogger(ExternalCalendarServiceResource.class);

    private static final String ENTITY_NAME = "externalCalendarService";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final ExternalCalendarServiceRepository externalCalendarServiceRepository;

    public ExternalCalendarServiceResource(ExternalCalendarServiceRepository externalCalendarServiceRepository) {
        this.externalCalendarServiceRepository = externalCalendarServiceRepository;
    }

    /**
     * {@code POST  /external-calendar-services} : Create a new externalCalendarService.
     *
     * @param externalCalendarService the externalCalendarService to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new externalCalendarService, or with status {@code 400 (Bad Request)} if the externalCalendarService has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("/external-calendar-services")
    public ResponseEntity<ExternalCalendarService> createExternalCalendarService(
        @RequestBody ExternalCalendarService externalCalendarService
    ) throws URISyntaxException {
        log.debug("REST request to save ExternalCalendarService : {}", externalCalendarService);
        if (externalCalendarService.getId() != null) {
            throw new BadRequestAlertException("A new externalCalendarService cannot already have an ID", ENTITY_NAME, "idexists");
        }
        ExternalCalendarService result = externalCalendarServiceRepository.save(externalCalendarService);
        return ResponseEntity
            .created(new URI("/api/external-calendar-services/" + result.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, result.getId().toString()))
            .body(result);
    }

    /**
     * {@code PUT  /external-calendar-services/:id} : Updates an existing externalCalendarService.
     *
     * @param id the id of the externalCalendarService to save.
     * @param externalCalendarService the externalCalendarService to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated externalCalendarService,
     * or with status {@code 400 (Bad Request)} if the externalCalendarService is not valid,
     * or with status {@code 500 (Internal Server Error)} if the externalCalendarService couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/external-calendar-services/{id}")
    public ResponseEntity<ExternalCalendarService> updateExternalCalendarService(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ExternalCalendarService externalCalendarService
    ) throws URISyntaxException {
        log.debug("REST request to update ExternalCalendarService : {}, {}", id, externalCalendarService);
        if (externalCalendarService.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, externalCalendarService.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!externalCalendarServiceRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        ExternalCalendarService result = externalCalendarServiceRepository.save(externalCalendarService);
        return ResponseEntity
            .ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, externalCalendarService.getId().toString()))
            .body(result);
    }

    /**
     * {@code PATCH  /external-calendar-services/:id} : Partial updates given fields of an existing externalCalendarService, field will ignore if it is null
     *
     * @param id the id of the externalCalendarService to save.
     * @param externalCalendarService the externalCalendarService to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated externalCalendarService,
     * or with status {@code 400 (Bad Request)} if the externalCalendarService is not valid,
     * or with status {@code 404 (Not Found)} if the externalCalendarService is not found,
     * or with status {@code 500 (Internal Server Error)} if the externalCalendarService couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/external-calendar-services/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<ExternalCalendarService> partialUpdateExternalCalendarService(
        @PathVariable(value = "id", required = false) final Long id,
        @RequestBody ExternalCalendarService externalCalendarService
    ) throws URISyntaxException {
        log.debug("REST request to partial update ExternalCalendarService partially : {}, {}", id, externalCalendarService);
        if (externalCalendarService.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, externalCalendarService.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!externalCalendarServiceRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<ExternalCalendarService> result = externalCalendarServiceRepository
            .findById(externalCalendarService.getId())
            .map(existingExternalCalendarService -> {
                if (externalCalendarService.getServiceType() != null) {
                    existingExternalCalendarService.setServiceType(externalCalendarService.getServiceType());
                }
                if (externalCalendarService.getClientId() != null) {
                    existingExternalCalendarService.setClientId(externalCalendarService.getClientId());
                }
                if (externalCalendarService.getClientSecret() != null) {
                    existingExternalCalendarService.setClientSecret(externalCalendarService.getClientSecret());
                }
                if (externalCalendarService.getRefreshToken() != null) {
                    existingExternalCalendarService.setRefreshToken(externalCalendarService.getRefreshToken());
                }
                if (externalCalendarService.getAccessToken() != null) {
                    existingExternalCalendarService.setAccessToken(externalCalendarService.getAccessToken());
                }

                return existingExternalCalendarService;
            })
            .map(externalCalendarServiceRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, externalCalendarService.getId().toString())
        );
    }

    /**
     * {@code GET  /external-calendar-services} : get all the externalCalendarServices.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of externalCalendarServices in body.
     */
    @GetMapping("/external-calendar-services")
    public List<ExternalCalendarService> getAllExternalCalendarServices() {
        log.debug("REST request to get all ExternalCalendarServices");
        return externalCalendarServiceRepository.findAll();
    }

    /**
     * {@code GET  /external-calendar-services/:id} : get the "id" externalCalendarService.
     *
     * @param id the id of the externalCalendarService to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the externalCalendarService, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/external-calendar-services/{id}")
    public ResponseEntity<ExternalCalendarService> getExternalCalendarService(@PathVariable Long id) {
        log.debug("REST request to get ExternalCalendarService : {}", id);
        Optional<ExternalCalendarService> externalCalendarService = externalCalendarServiceRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(externalCalendarService);
    }

    /**
     * {@code DELETE  /external-calendar-services/:id} : delete the "id" externalCalendarService.
     *
     * @param id the id of the externalCalendarService to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/external-calendar-services/{id}")
    public ResponseEntity<Void> deleteExternalCalendarService(@PathVariable Long id) {
        log.debug("REST request to delete ExternalCalendarService : {}", id);
        externalCalendarServiceRepository.deleteById(id);
        return ResponseEntity
            .noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
