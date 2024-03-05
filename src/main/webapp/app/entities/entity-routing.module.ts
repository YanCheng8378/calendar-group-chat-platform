import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: 'app-user',
        data: { pageTitle: 'AppUsers' },
        loadChildren: () => import('./app-user/app-user.module').then(m => m.AppUserModule),
      },
      {
        path: 'user-group',
        data: { pageTitle: 'UserGroups' },
        loadChildren: () => import('./user-group/user-group.module').then(m => m.UserGroupModule),
      },
      {
        path: 'event',
        data: { pageTitle: 'Events' },
        loadChildren: () => import('./event/event.module').then(m => m.EventModule),
      },
      {
        path: 'event-tag',
        data: { pageTitle: 'EventTags' },
        loadChildren: () => import('./event-tag/event-tag.module').then(m => m.EventTagModule),
      },
      {
        path: 'calendar',
        data: { pageTitle: 'Calendars' },
        loadChildren: () => import('./calendar/calendar.module').then(m => m.CalendarModule),
      },
      {
        path: 'weather',
        data: { pageTitle: 'Weathers' },
        loadChildren: () => import('./weather/weather.module').then(m => m.WeatherModule),
      },
      {
        path: 'external-calendar-service',
        data: { pageTitle: 'ExternalCalendarServices' },
        loadChildren: () =>
          import('./external-calendar-service/external-calendar-service.module').then(m => m.ExternalCalendarServiceModule),
      },
      {
        path: 'message',
        data: { pageTitle: 'Messages' },
        loadChildren: () => import('./message/message.module').then(m => m.MessageModule),
      },
      {
        path: 'poll',
        data: { pageTitle: 'Polls' },
        loadChildren: () => import('./poll/poll.module').then(m => m.PollModule),
      },
      {
        path: 'vote-option',
        data: { pageTitle: 'VoteOptions' },
        loadChildren: () => import('./vote-option/vote-option.module').then(m => m.VoteOptionModule),
      },
      {
        path: 'vote',
        data: { pageTitle: 'Votes' },
        loadChildren: () => import('./vote/vote.module').then(m => m.VoteModule),
      },
      {
        path: 'location',
        data: { pageTitle: 'Locations' },
        loadChildren: () => import('./location/location.module').then(m => m.LocationModule),
      },
      /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
    ]),
  ],
})
export class EntityRoutingModule {}
