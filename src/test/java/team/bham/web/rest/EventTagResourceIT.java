package team.bham.web.rest;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.List;
import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;
import javax.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import team.bham.IntegrationTest;
import team.bham.domain.EventTag;
import team.bham.repository.EventTagRepository;

/**
 * Integration tests for the {@link EventTagResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class EventTagResourceIT {

    private static final String DEFAULT_NAME = "AAAAAAAAAA";
    private static final String UPDATED_NAME = "BBBBBBBBBB";

    private static final String DEFAULT_COLOUR = "AAAAAAAAAA";
    private static final String UPDATED_COLOUR = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/event-tags";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong count = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private EventTagRepository eventTagRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restEventTagMockMvc;

    private EventTag eventTag;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static EventTag createEntity(EntityManager em) {
        EventTag eventTag = new EventTag().name(DEFAULT_NAME).colour(DEFAULT_COLOUR);
        return eventTag;
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static EventTag createUpdatedEntity(EntityManager em) {
        EventTag eventTag = new EventTag().name(UPDATED_NAME).colour(UPDATED_COLOUR);
        return eventTag;
    }

    @BeforeEach
    public void initTest() {
        eventTag = createEntity(em);
    }

    @Test
    @Transactional
    void createEventTag() throws Exception {
        int databaseSizeBeforeCreate = eventTagRepository.findAll().size();
        // Create the EventTag
        restEventTagMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(TestUtil.convertObjectToJsonBytes(eventTag)))
            .andExpect(status().isCreated());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeCreate + 1);
        EventTag testEventTag = eventTagList.get(eventTagList.size() - 1);
        assertThat(testEventTag.getName()).isEqualTo(DEFAULT_NAME);
        assertThat(testEventTag.getColour()).isEqualTo(DEFAULT_COLOUR);
    }

    @Test
    @Transactional
    void createEventTagWithExistingId() throws Exception {
        // Create the EventTag with an existing ID
        eventTag.setId(1L);

        int databaseSizeBeforeCreate = eventTagRepository.findAll().size();

        // An entity with an existing ID cannot be created, so this API call must fail
        restEventTagMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(TestUtil.convertObjectToJsonBytes(eventTag)))
            .andExpect(status().isBadRequest());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllEventTags() throws Exception {
        // Initialize the database
        eventTagRepository.saveAndFlush(eventTag);

        // Get all the eventTagList
        restEventTagMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(eventTag.getId().intValue())))
            .andExpect(jsonPath("$.[*].name").value(hasItem(DEFAULT_NAME)))
            .andExpect(jsonPath("$.[*].colour").value(hasItem(DEFAULT_COLOUR)));
    }

    @Test
    @Transactional
    void getEventTag() throws Exception {
        // Initialize the database
        eventTagRepository.saveAndFlush(eventTag);

        // Get the eventTag
        restEventTagMockMvc
            .perform(get(ENTITY_API_URL_ID, eventTag.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(eventTag.getId().intValue()))
            .andExpect(jsonPath("$.name").value(DEFAULT_NAME))
            .andExpect(jsonPath("$.colour").value(DEFAULT_COLOUR));
    }

    @Test
    @Transactional
    void getNonExistingEventTag() throws Exception {
        // Get the eventTag
        restEventTagMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingEventTag() throws Exception {
        // Initialize the database
        eventTagRepository.saveAndFlush(eventTag);

        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();

        // Update the eventTag
        EventTag updatedEventTag = eventTagRepository.findById(eventTag.getId()).get();
        // Disconnect from session so that the updates on updatedEventTag are not directly saved in db
        em.detach(updatedEventTag);
        updatedEventTag.name(UPDATED_NAME).colour(UPDATED_COLOUR);

        restEventTagMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedEventTag.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(updatedEventTag))
            )
            .andExpect(status().isOk());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
        EventTag testEventTag = eventTagList.get(eventTagList.size() - 1);
        assertThat(testEventTag.getName()).isEqualTo(UPDATED_NAME);
        assertThat(testEventTag.getColour()).isEqualTo(UPDATED_COLOUR);
    }

    @Test
    @Transactional
    void putNonExistingEventTag() throws Exception {
        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();
        eventTag.setId(count.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restEventTagMockMvc
            .perform(
                put(ENTITY_API_URL_ID, eventTag.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(eventTag))
            )
            .andExpect(status().isBadRequest());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchEventTag() throws Exception {
        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();
        eventTag.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEventTagMockMvc
            .perform(
                put(ENTITY_API_URL_ID, count.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(eventTag))
            )
            .andExpect(status().isBadRequest());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamEventTag() throws Exception {
        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();
        eventTag.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEventTagMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(TestUtil.convertObjectToJsonBytes(eventTag)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateEventTagWithPatch() throws Exception {
        // Initialize the database
        eventTagRepository.saveAndFlush(eventTag);

        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();

        // Update the eventTag using partial update
        EventTag partialUpdatedEventTag = new EventTag();
        partialUpdatedEventTag.setId(eventTag.getId());

        partialUpdatedEventTag.name(UPDATED_NAME);

        restEventTagMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedEventTag.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(partialUpdatedEventTag))
            )
            .andExpect(status().isOk());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
        EventTag testEventTag = eventTagList.get(eventTagList.size() - 1);
        assertThat(testEventTag.getName()).isEqualTo(UPDATED_NAME);
        assertThat(testEventTag.getColour()).isEqualTo(DEFAULT_COLOUR);
    }

    @Test
    @Transactional
    void fullUpdateEventTagWithPatch() throws Exception {
        // Initialize the database
        eventTagRepository.saveAndFlush(eventTag);

        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();

        // Update the eventTag using partial update
        EventTag partialUpdatedEventTag = new EventTag();
        partialUpdatedEventTag.setId(eventTag.getId());

        partialUpdatedEventTag.name(UPDATED_NAME).colour(UPDATED_COLOUR);

        restEventTagMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedEventTag.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(partialUpdatedEventTag))
            )
            .andExpect(status().isOk());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
        EventTag testEventTag = eventTagList.get(eventTagList.size() - 1);
        assertThat(testEventTag.getName()).isEqualTo(UPDATED_NAME);
        assertThat(testEventTag.getColour()).isEqualTo(UPDATED_COLOUR);
    }

    @Test
    @Transactional
    void patchNonExistingEventTag() throws Exception {
        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();
        eventTag.setId(count.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restEventTagMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, eventTag.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(eventTag))
            )
            .andExpect(status().isBadRequest());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchEventTag() throws Exception {
        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();
        eventTag.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEventTagMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, count.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(eventTag))
            )
            .andExpect(status().isBadRequest());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamEventTag() throws Exception {
        int databaseSizeBeforeUpdate = eventTagRepository.findAll().size();
        eventTag.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restEventTagMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(TestUtil.convertObjectToJsonBytes(eventTag)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the EventTag in the database
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteEventTag() throws Exception {
        // Initialize the database
        eventTagRepository.saveAndFlush(eventTag);

        int databaseSizeBeforeDelete = eventTagRepository.findAll().size();

        // Delete the eventTag
        restEventTagMockMvc
            .perform(delete(ENTITY_API_URL_ID, eventTag.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        List<EventTag> eventTagList = eventTagRepository.findAll();
        assertThat(eventTagList).hasSize(databaseSizeBeforeDelete - 1);
    }
}
