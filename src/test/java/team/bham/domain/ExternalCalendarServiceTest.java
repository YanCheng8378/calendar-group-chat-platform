package team.bham.domain;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import team.bham.web.rest.TestUtil;

class ExternalCalendarServiceTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(ExternalCalendarService.class);
        ExternalCalendarService externalCalendarService1 = new ExternalCalendarService();
        externalCalendarService1.setId(1L);
        ExternalCalendarService externalCalendarService2 = new ExternalCalendarService();
        externalCalendarService2.setId(externalCalendarService1.getId());
        assertThat(externalCalendarService1).isEqualTo(externalCalendarService2);
        externalCalendarService2.setId(2L);
        assertThat(externalCalendarService1).isNotEqualTo(externalCalendarService2);
        externalCalendarService1.setId(null);
        assertThat(externalCalendarService1).isNotEqualTo(externalCalendarService2);
    }
}
