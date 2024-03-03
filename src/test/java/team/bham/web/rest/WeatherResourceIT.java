package team.bham.web.rest;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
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
import org.springframework.util.Base64Utils;
import team.bham.IntegrationTest;
import team.bham.domain.Weather;
import team.bham.domain.enumeration.WeatherType;
import team.bham.repository.WeatherRepository;

/**
 * Integration tests for the {@link WeatherResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class WeatherResourceIT {

    private static final String DEFAULT_LOCATION = "AAAAAAAAAA";
    private static final String UPDATED_LOCATION = "BBBBBBBBBB";

    private static final Instant DEFAULT_START_TIME = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_START_TIME = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final Instant DEFAULT_END_TIME = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_END_TIME = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final Double DEFAULT_RAINFALL = 1D;
    private static final Double UPDATED_RAINFALL = 2D;

    private static final Double DEFAULT_PRECIPITATION_PROBABILITY = 1D;
    private static final Double UPDATED_PRECIPITATION_PROBABILITY = 2D;

    private static final WeatherType DEFAULT_WEATHER_TYPE = WeatherType.LightRain;
    private static final WeatherType UPDATED_WEATHER_TYPE = WeatherType.ModerateRain;

    private static final byte[] DEFAULT_ICON = TestUtil.createByteArray(1, "0");
    private static final byte[] UPDATED_ICON = TestUtil.createByteArray(1, "1");
    private static final String DEFAULT_ICON_CONTENT_TYPE = "image/jpg";
    private static final String UPDATED_ICON_CONTENT_TYPE = "image/png";

    private static final String ENTITY_API_URL = "/api/weathers";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong count = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private WeatherRepository weatherRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restWeatherMockMvc;

    private Weather weather;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Weather createEntity(EntityManager em) {
        Weather weather = new Weather()
            .location(DEFAULT_LOCATION)
            .startTime(DEFAULT_START_TIME)
            .endTime(DEFAULT_END_TIME)
            .rainfall(DEFAULT_RAINFALL)
            .precipitationProbability(DEFAULT_PRECIPITATION_PROBABILITY)
            .weatherType(DEFAULT_WEATHER_TYPE)
            .icon(DEFAULT_ICON)
            .iconContentType(DEFAULT_ICON_CONTENT_TYPE);
        return weather;
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Weather createUpdatedEntity(EntityManager em) {
        Weather weather = new Weather()
            .location(UPDATED_LOCATION)
            .startTime(UPDATED_START_TIME)
            .endTime(UPDATED_END_TIME)
            .rainfall(UPDATED_RAINFALL)
            .precipitationProbability(UPDATED_PRECIPITATION_PROBABILITY)
            .weatherType(UPDATED_WEATHER_TYPE)
            .icon(UPDATED_ICON)
            .iconContentType(UPDATED_ICON_CONTENT_TYPE);
        return weather;
    }

    @BeforeEach
    public void initTest() {
        weather = createEntity(em);
    }

    @Test
    @Transactional
    void createWeather() throws Exception {
        int databaseSizeBeforeCreate = weatherRepository.findAll().size();
        // Create the Weather
        restWeatherMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(TestUtil.convertObjectToJsonBytes(weather)))
            .andExpect(status().isCreated());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeCreate + 1);
        Weather testWeather = weatherList.get(weatherList.size() - 1);
        assertThat(testWeather.getLocation()).isEqualTo(DEFAULT_LOCATION);
        assertThat(testWeather.getStartTime()).isEqualTo(DEFAULT_START_TIME);
        assertThat(testWeather.getEndTime()).isEqualTo(DEFAULT_END_TIME);
        assertThat(testWeather.getRainfall()).isEqualTo(DEFAULT_RAINFALL);
        assertThat(testWeather.getPrecipitationProbability()).isEqualTo(DEFAULT_PRECIPITATION_PROBABILITY);
        assertThat(testWeather.getWeatherType()).isEqualTo(DEFAULT_WEATHER_TYPE);
        assertThat(testWeather.getIcon()).isEqualTo(DEFAULT_ICON);
        assertThat(testWeather.getIconContentType()).isEqualTo(DEFAULT_ICON_CONTENT_TYPE);
    }

    @Test
    @Transactional
    void createWeatherWithExistingId() throws Exception {
        // Create the Weather with an existing ID
        weather.setId(1L);

        int databaseSizeBeforeCreate = weatherRepository.findAll().size();

        // An entity with an existing ID cannot be created, so this API call must fail
        restWeatherMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(TestUtil.convertObjectToJsonBytes(weather)))
            .andExpect(status().isBadRequest());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void getAllWeathers() throws Exception {
        // Initialize the database
        weatherRepository.saveAndFlush(weather);

        // Get all the weatherList
        restWeatherMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(weather.getId().intValue())))
            .andExpect(jsonPath("$.[*].location").value(hasItem(DEFAULT_LOCATION)))
            .andExpect(jsonPath("$.[*].startTime").value(hasItem(DEFAULT_START_TIME.toString())))
            .andExpect(jsonPath("$.[*].endTime").value(hasItem(DEFAULT_END_TIME.toString())))
            .andExpect(jsonPath("$.[*].rainfall").value(hasItem(DEFAULT_RAINFALL.doubleValue())))
            .andExpect(jsonPath("$.[*].precipitationProbability").value(hasItem(DEFAULT_PRECIPITATION_PROBABILITY.doubleValue())))
            .andExpect(jsonPath("$.[*].weatherType").value(hasItem(DEFAULT_WEATHER_TYPE.toString())))
            .andExpect(jsonPath("$.[*].iconContentType").value(hasItem(DEFAULT_ICON_CONTENT_TYPE)))
            .andExpect(jsonPath("$.[*].icon").value(hasItem(Base64Utils.encodeToString(DEFAULT_ICON))));
    }

    @Test
    @Transactional
    void getWeather() throws Exception {
        // Initialize the database
        weatherRepository.saveAndFlush(weather);

        // Get the weather
        restWeatherMockMvc
            .perform(get(ENTITY_API_URL_ID, weather.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(weather.getId().intValue()))
            .andExpect(jsonPath("$.location").value(DEFAULT_LOCATION))
            .andExpect(jsonPath("$.startTime").value(DEFAULT_START_TIME.toString()))
            .andExpect(jsonPath("$.endTime").value(DEFAULT_END_TIME.toString()))
            .andExpect(jsonPath("$.rainfall").value(DEFAULT_RAINFALL.doubleValue()))
            .andExpect(jsonPath("$.precipitationProbability").value(DEFAULT_PRECIPITATION_PROBABILITY.doubleValue()))
            .andExpect(jsonPath("$.weatherType").value(DEFAULT_WEATHER_TYPE.toString()))
            .andExpect(jsonPath("$.iconContentType").value(DEFAULT_ICON_CONTENT_TYPE))
            .andExpect(jsonPath("$.icon").value(Base64Utils.encodeToString(DEFAULT_ICON)));
    }

    @Test
    @Transactional
    void getNonExistingWeather() throws Exception {
        // Get the weather
        restWeatherMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingWeather() throws Exception {
        // Initialize the database
        weatherRepository.saveAndFlush(weather);

        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();

        // Update the weather
        Weather updatedWeather = weatherRepository.findById(weather.getId()).get();
        // Disconnect from session so that the updates on updatedWeather are not directly saved in db
        em.detach(updatedWeather);
        updatedWeather
            .location(UPDATED_LOCATION)
            .startTime(UPDATED_START_TIME)
            .endTime(UPDATED_END_TIME)
            .rainfall(UPDATED_RAINFALL)
            .precipitationProbability(UPDATED_PRECIPITATION_PROBABILITY)
            .weatherType(UPDATED_WEATHER_TYPE)
            .icon(UPDATED_ICON)
            .iconContentType(UPDATED_ICON_CONTENT_TYPE);

        restWeatherMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedWeather.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(updatedWeather))
            )
            .andExpect(status().isOk());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
        Weather testWeather = weatherList.get(weatherList.size() - 1);
        assertThat(testWeather.getLocation()).isEqualTo(UPDATED_LOCATION);
        assertThat(testWeather.getStartTime()).isEqualTo(UPDATED_START_TIME);
        assertThat(testWeather.getEndTime()).isEqualTo(UPDATED_END_TIME);
        assertThat(testWeather.getRainfall()).isEqualTo(UPDATED_RAINFALL);
        assertThat(testWeather.getPrecipitationProbability()).isEqualTo(UPDATED_PRECIPITATION_PROBABILITY);
        assertThat(testWeather.getWeatherType()).isEqualTo(UPDATED_WEATHER_TYPE);
        assertThat(testWeather.getIcon()).isEqualTo(UPDATED_ICON);
        assertThat(testWeather.getIconContentType()).isEqualTo(UPDATED_ICON_CONTENT_TYPE);
    }

    @Test
    @Transactional
    void putNonExistingWeather() throws Exception {
        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();
        weather.setId(count.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restWeatherMockMvc
            .perform(
                put(ENTITY_API_URL_ID, weather.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(weather))
            )
            .andExpect(status().isBadRequest());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchWeather() throws Exception {
        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();
        weather.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restWeatherMockMvc
            .perform(
                put(ENTITY_API_URL_ID, count.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(TestUtil.convertObjectToJsonBytes(weather))
            )
            .andExpect(status().isBadRequest());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamWeather() throws Exception {
        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();
        weather.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restWeatherMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(TestUtil.convertObjectToJsonBytes(weather)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateWeatherWithPatch() throws Exception {
        // Initialize the database
        weatherRepository.saveAndFlush(weather);

        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();

        // Update the weather using partial update
        Weather partialUpdatedWeather = new Weather();
        partialUpdatedWeather.setId(weather.getId());

        partialUpdatedWeather
            .startTime(UPDATED_START_TIME)
            .endTime(UPDATED_END_TIME)
            .rainfall(UPDATED_RAINFALL)
            .precipitationProbability(UPDATED_PRECIPITATION_PROBABILITY)
            .weatherType(UPDATED_WEATHER_TYPE);

        restWeatherMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedWeather.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(partialUpdatedWeather))
            )
            .andExpect(status().isOk());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
        Weather testWeather = weatherList.get(weatherList.size() - 1);
        assertThat(testWeather.getLocation()).isEqualTo(DEFAULT_LOCATION);
        assertThat(testWeather.getStartTime()).isEqualTo(UPDATED_START_TIME);
        assertThat(testWeather.getEndTime()).isEqualTo(UPDATED_END_TIME);
        assertThat(testWeather.getRainfall()).isEqualTo(UPDATED_RAINFALL);
        assertThat(testWeather.getPrecipitationProbability()).isEqualTo(UPDATED_PRECIPITATION_PROBABILITY);
        assertThat(testWeather.getWeatherType()).isEqualTo(UPDATED_WEATHER_TYPE);
        assertThat(testWeather.getIcon()).isEqualTo(DEFAULT_ICON);
        assertThat(testWeather.getIconContentType()).isEqualTo(DEFAULT_ICON_CONTENT_TYPE);
    }

    @Test
    @Transactional
    void fullUpdateWeatherWithPatch() throws Exception {
        // Initialize the database
        weatherRepository.saveAndFlush(weather);

        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();

        // Update the weather using partial update
        Weather partialUpdatedWeather = new Weather();
        partialUpdatedWeather.setId(weather.getId());

        partialUpdatedWeather
            .location(UPDATED_LOCATION)
            .startTime(UPDATED_START_TIME)
            .endTime(UPDATED_END_TIME)
            .rainfall(UPDATED_RAINFALL)
            .precipitationProbability(UPDATED_PRECIPITATION_PROBABILITY)
            .weatherType(UPDATED_WEATHER_TYPE)
            .icon(UPDATED_ICON)
            .iconContentType(UPDATED_ICON_CONTENT_TYPE);

        restWeatherMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedWeather.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(partialUpdatedWeather))
            )
            .andExpect(status().isOk());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
        Weather testWeather = weatherList.get(weatherList.size() - 1);
        assertThat(testWeather.getLocation()).isEqualTo(UPDATED_LOCATION);
        assertThat(testWeather.getStartTime()).isEqualTo(UPDATED_START_TIME);
        assertThat(testWeather.getEndTime()).isEqualTo(UPDATED_END_TIME);
        assertThat(testWeather.getRainfall()).isEqualTo(UPDATED_RAINFALL);
        assertThat(testWeather.getPrecipitationProbability()).isEqualTo(UPDATED_PRECIPITATION_PROBABILITY);
        assertThat(testWeather.getWeatherType()).isEqualTo(UPDATED_WEATHER_TYPE);
        assertThat(testWeather.getIcon()).isEqualTo(UPDATED_ICON);
        assertThat(testWeather.getIconContentType()).isEqualTo(UPDATED_ICON_CONTENT_TYPE);
    }

    @Test
    @Transactional
    void patchNonExistingWeather() throws Exception {
        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();
        weather.setId(count.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restWeatherMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, weather.getId())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(weather))
            )
            .andExpect(status().isBadRequest());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchWeather() throws Exception {
        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();
        weather.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restWeatherMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, count.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(TestUtil.convertObjectToJsonBytes(weather))
            )
            .andExpect(status().isBadRequest());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamWeather() throws Exception {
        int databaseSizeBeforeUpdate = weatherRepository.findAll().size();
        weather.setId(count.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restWeatherMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(TestUtil.convertObjectToJsonBytes(weather)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Weather in the database
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteWeather() throws Exception {
        // Initialize the database
        weatherRepository.saveAndFlush(weather);

        int databaseSizeBeforeDelete = weatherRepository.findAll().size();

        // Delete the weather
        restWeatherMockMvc
            .perform(delete(ENTITY_API_URL_ID, weather.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        List<Weather> weatherList = weatherRepository.findAll();
        assertThat(weatherList).hasSize(databaseSizeBeforeDelete - 1);
    }
}
