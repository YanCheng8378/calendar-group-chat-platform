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
import team.bham.domain.ExternalCalendarService;
import team.bham.domain.enumeration.ServiceType;
import team.bham.repository.ExternalCalendarServiceRepository;

/**
 * Integration tests for the {@link ExternalCalendarServiceResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class ExternalCalendarServiceResourceIT {

    private static final ServiceType DEFAULT_SERVICE_TYPE = ServiceType.Google;
    private static final ServiceType UPDATED_SERVICE_TYPE = ServiceType.Outlook;

    private static final String DEFAULT_CLIENT_ID = "AAAAAAAAAA";
    private static final String UPDATED_CLIENT_ID = "BBBBBBBBBB";

    private static final String DEFAULT_CLIENT_SECRET = "AAAAAAAAAA";
    private static final String UPDATED_CLIENT_SECRET = "BBBBBBBBBB";

    private static final String DEFAULT_REFRESH_TOKEN = "AAAAAAAAAA";
    private static final String UPDATED_REFRESH_TOKEN = "BBBBBBBBBB";

    private static final String DEFAULT_ACCESS_TOKEN = "AAAAAAAAAA";
    private static final String UPDATED_ACCESS_TOKEN = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/external-calendar-services";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong count = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ExternalCalendarServiceRepository externalCalendarServiceRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restExternalCalendarServiceMockMvc;

    private ExternalCalendarService externalCalendarService;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static ExternalCalendarService createEntity(EntityManager em) {
        ExternalCalendarService externalCalendarService = new ExternalCalendarService()
            .serviceType(DEFAULT_SERVICE_TYPE)
            .clientId(DEFAULT_CLIENT_ID)
            .clientSecret(DEFAULT_CLIENT_SECRET)
            .refreshToken(DEFAULT_REFRESH_TOKEN)
            .accessToken(DEFAULT_ACCESS_TOKEN);
        return externalCalendarService;
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static ExternalCalendarService createUpdatedEntity(EntityManager em) {
        ExternalCalendarService externalCalendarService = new ExternalCalendarService()
            .serviceType(UPDATED_SERVICE_TYPE)
            .clientId(UPDATED_CLIENT_ID)
            .clientSecret(UPDATED_CLIENT_SECRET)
            .refreshToken(UPDATED_REFRESH_TOKEN)
            .accessToken(UPDATED_ACCESS_TOKEN);
        return externalCalendarService;
    }

    @BeforeEach
    public void initTest() {
        externalCalendarService = createEntity(em);
    }

    @Test
    @Transactional
    void createExternalCalendarService() throws Exception {
        int databaseSizeBeforeCreate = externalCalendarServiceRepository.findAll().size();
        // Create the ExternalCalendarService
        restExternalCalendarServiceMockMvc
            .perform(
                post(ENTITY_API_URL)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(externalCalendarService))
            )
            .andExpect(status().isCreated());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeCreate + 1);
        ExternalCalendarService testExternalCalendarService = externalCalendarServiceList.get(externalCalendarServiceList.size() - 1);
        assertThat(testExternalCalendarService.getServiceType()).isEqualTo(DEFAULT_SERVICE_TYPE);
        assertThat(testExternalCalendarService.getClientId()).isEqualTo(DEFAULT_CLIENT_ID);
        assertThat(testExternalCalendarService.getClientSecret()).isEqualTo(DEFAULT_CLIENT_SECRET);
        assertThat(testExternalCalendarService.getRefreshToken()).isEqualTo(DEFAULT_REFRESH_TOKEN);
        assertThat(testExternalCalendarService.getAccessToken()).isEqualTo(DEFAULT_ACCESS_TOKEN);
    }

    @Test
    @Transactional
    void createExternalCalendarServiceWithExistingId() throws Exception {
        // Create the ExternalCalendarService with an existing ID
        externalCalendarService.setId(1L);

        int databaseSizeBeforeCreate = externalCalendarServiceRepository.findAll().size();

        // An entity with an existing ID cannot be created, so this API call must fail
        restExternalCalendarServiceMockMvc
            .perform(
                post(ENTITY_API_URL)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(externalCalendarService))
            )
            .andExpect(status().isBadRequest());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllExternalCalendarServices() throws Exception {
        // Initialize the database
        externalCalendarServiceRepository.saveAndFlush(externalCalendarService);

        // Get all the externalCalendarServiceList
        restExternalCalendarServiceMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(externalCalendarService.getId().intValue())))
            .andExpect(jsonPath("$.[*].serviceType").value(hasItem(DEFAULT_SERVICE_TYPE.toString())))
            .andExpect(jsonPath("$.[*].clientId").value(hasItem(DEFAULT_CLIENT_ID)))
            .andExpect(jsonPath("$.[*].clientSecret").value(hasItem(DEFAULT_CLIENT_SECRET)))
            .andExpect(jsonPath("$.[*].refreshToken").value(hasItem(DEFAULT_REFRESH_TOKEN)))
            .andExpect(jsonPath("$.[*].accessToken").value(hasItem(DEFAULT_ACCESS_TOKEN)));
    }

    @Test
    @Transactional
    void getExternalCalendarService() throws Exception {
        // Initialize the database
        externalCalendarServiceRepository.saveAndFlush(externalCalendarService);

        // Get the externalCalendarService
        restExternalCalendarServiceMockMvc
            .perform(get(ENTITY_API_URL_ID, externalCalendarService.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(externalCalendarService.getId().intValue()))
            .andExpect(jsonPath("$.serviceType").value(DEFAULT_SERVICE_TYPE.toString()))
            .andExpect(jsonPath("$.clientId").value(DEFAULT_CLIENT_ID))
            .andExpect(jsonPath("$.clientSecret").value(DEFAULT_CLIENT_SECRET))
            .andExpect(jsonPath("$.refreshToken").value(DEFAULT_REFRESH_TOKEN))
            .andExpect(jsonPath("$.accessToken").value(DEFAULT_ACCESS_TOKEN));
    }

    @Test
    @Transactional
    void getNonExistingExternalCalendarService() throws Exception {
        // Get the externalCalendarService
        restExternalCalendarServiceMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingExternalCalendarService() throws Exception {
        // Initialize the database
        externalCalendarServiceRepository.saveAndFlush(externalCalendarService);

        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();

        // Update the externalCalendarService
        ExternalCalendarService updatedExternalCalendarService = externalCalendarServiceRepository
            .findById(externalCalendarService.getId())
            .get();
        // Disconnect from session so that the updates on updatedExternalCalendarService are not directly saved in db
        em.detach(updatedExternalCalendarService);
        updatedExternalCalendarService
            .serviceType(UPDATED_SERVICE_TYPE)
            .clientId(UPDATED_CLIENT_ID)
            .clientSecret(UPDATED_CLIENT_SECRET)
            .refreshToken(UPDATED_REFRESH_TOKEN)
            .accessToken(UPDATED_ACCESS_TOKEN);

        restExternalCalendarServiceMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedExternalCalendarService.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(updatedExternalCalendarService))
            )
            .andExpect(status().isOk());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
        ExternalCalendarService testExternalCalendarService = externalCalendarServiceList.get(externalCalendarServiceList.size() - 1);
        assertThat(testExternalCalendarService.getServiceType()).isEqualTo(UPDATED_SERVICE_TYPE);
        assertThat(testExternalCalendarService.getClientId()).isEqualTo(UPDATED_CLIENT_ID);
        assertThat(testExternalCalendarService.getClientSecret()).isEqualTo(UPDATED_CLIENT_SECRET);
        assertThat(testExternalCalendarService.getRefreshToken()).isEqualTo(UPDATED_REFRESH_TOKEN);
        assertThat(testExternalCalendarService.getAccessToken()).isEqualTo(UPDATED_ACCESS_TOKEN);
    }

    @Test
    @Transactional
    void putNonExistingExternalCalendarService() throws Exception {
        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();
        externalCalendarService.setId(count.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restExternalCalendarServiceMockMvc
            .perform(
                put(ENTITY_API_URL_ID, externalCalendarService.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(externalCalendarService))
            )
            .andExpect(status().isBadRequest());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchExternalCalendarService() throws Exception {
        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();
        externalCalendarService.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restExternalCalendarServiceMockMvc
            .perform(
                put(ENTITY_API_URL_ID, count.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(externalCalendarService))
            )
            .andExpect(status().isBadRequest());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamExternalCalendarService() throws Exception {
        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();
        externalCalendarService.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restExternalCalendarServiceMockMvc
            .perform(
                put(ENTITY_API_URL)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(externalCalendarService))
            )
            .andExpect(status().isMethodNotAllowed());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateExternalCalendarServiceWithPatch() throws Exception {
        // Initialize the database
        externalCalendarServiceRepository.saveAndFlush(externalCalendarService);

        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();

        // Update the externalCalendarService using partial update
        ExternalCalendarService partialUpdatedExternalCalendarService = new ExternalCalendarService();
        partialUpdatedExternalCalendarService.setId(externalCalendarService.getId());

        partialUpdatedExternalCalendarService
            .serviceType(UPDATED_SERVICE_TYPE)
            .clientId(UPDATED_CLIENT_ID)
            .accessToken(UPDATED_ACCESS_TOKEN);

        restExternalCalendarServiceMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedExternalCalendarService.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(partialUpdatedExternalCalendarService))
            )
            .andExpect(status().isOk());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
        ExternalCalendarService testExternalCalendarService = externalCalendarServiceList.get(externalCalendarServiceList.size() - 1);
        assertThat(testExternalCalendarService.getServiceType()).isEqualTo(UPDATED_SERVICE_TYPE);
        assertThat(testExternalCalendarService.getClientId()).isEqualTo(UPDATED_CLIENT_ID);
        assertThat(testExternalCalendarService.getClientSecret()).isEqualTo(DEFAULT_CLIENT_SECRET);
        assertThat(testExternalCalendarService.getRefreshToken()).isEqualTo(DEFAULT_REFRESH_TOKEN);
        assertThat(testExternalCalendarService.getAccessToken()).isEqualTo(UPDATED_ACCESS_TOKEN);
    }

    @Test
    @Transactional
    void fullUpdateExternalCalendarServiceWithPatch() throws Exception {
        // Initialize the database
        externalCalendarServiceRepository.saveAndFlush(externalCalendarService);

        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();

        // Update the externalCalendarService using partial update
        ExternalCalendarService partialUpdatedExternalCalendarService = new ExternalCalendarService();
        partialUpdatedExternalCalendarService.setId(externalCalendarService.getId());

        partialUpdatedExternalCalendarService
            .serviceType(UPDATED_SERVICE_TYPE)
            .clientId(UPDATED_CLIENT_ID)
            .clientSecret(UPDATED_CLIENT_SECRET)
            .refreshToken(UPDATED_REFRESH_TOKEN)
            .accessToken(UPDATED_ACCESS_TOKEN);

        restExternalCalendarServiceMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedExternalCalendarService.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(partialUpdatedExternalCalendarService))
            )
            .andExpect(status().isOk());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
        ExternalCalendarService testExternalCalendarService = externalCalendarServiceList.get(externalCalendarServiceList.size() - 1);
        assertThat(testExternalCalendarService.getServiceType()).isEqualTo(UPDATED_SERVICE_TYPE);
        assertThat(testExternalCalendarService.getClientId()).isEqualTo(UPDATED_CLIENT_ID);
        assertThat(testExternalCalendarService.getClientSecret()).isEqualTo(UPDATED_CLIENT_SECRET);
        assertThat(testExternalCalendarService.getRefreshToken()).isEqualTo(UPDATED_REFRESH_TOKEN);
        assertThat(testExternalCalendarService.getAccessToken()).isEqualTo(UPDATED_ACCESS_TOKEN);
    }

    @Test
    @Transactional
    void patchNonExistingExternalCalendarService() throws Exception {
        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();
        externalCalendarService.setId(count.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restExternalCalendarServiceMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, externalCalendarService.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(externalCalendarService))
            )
            .andExpect(status().isBadRequest());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchExternalCalendarService() throws Exception {
        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();
        externalCalendarService.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restExternalCalendarServiceMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, count.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(externalCalendarService))
            )
            .andExpect(status().isBadRequest());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamExternalCalendarService() throws Exception {
        int databaseSizeBeforeUpdate = externalCalendarServiceRepository.findAll().size();
        externalCalendarService.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restExternalCalendarServiceMockMvc
            .perform(
                patch(ENTITY_API_URL)
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(externalCalendarService))
            )
            .andExpect(status().isMethodNotAllowed());

        // Validate the ExternalCalendarService in the database
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteExternalCalendarService() throws Exception {
        // Initialize the database
        externalCalendarServiceRepository.saveAndFlush(externalCalendarService);

        int databaseSizeBeforeDelete = externalCalendarServiceRepository.findAll().size();

        // Delete the externalCalendarService
        restExternalCalendarServiceMockMvc
            .perform(delete(ENTITY_API_URL_ID, externalCalendarService.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        List<ExternalCalendarService> externalCalendarServiceList = externalCalendarServiceRepository.findAll();
        assertThat(externalCalendarServiceList).hasSize(databaseSizeBeforeDelete - 1);
    }
}
