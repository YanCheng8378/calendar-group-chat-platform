package team.bham.domain;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import team.bham.web.rest.TestUtil;

class EventTagTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(EventTag.class);
        EventTag eventTag1 = new EventTag();
        eventTag1.setId(1L);
        EventTag eventTag2 = new EventTag();
        eventTag2.setId(eventTag1.getId());
        assertThat(eventTag1).isEqualTo(eventTag2);
        eventTag2.setId(2L);
        assertThat(eventTag1).isNotEqualTo(eventTag2);
        eventTag1.setId(null);
        assertThat(eventTag1).isNotEqualTo(eventTag2);
    }
}
