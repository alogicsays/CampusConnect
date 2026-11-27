(function () {
  'use strict';
  angular.module('campusConnectApp').factory('CampusApi', function ($http) {
    var baseUrl = '/';
    return {
      getEvents: function () { return $http.get(baseUrl + 'events'); },
      createEvent: function (event) { return $http.post(baseUrl + 'events', event); },
      updateEvent: function (event) { return $http.put(baseUrl + 'events/' + event.id, event); },
      deleteEvent: function (id) { return $http.delete(baseUrl + 'events/' + id); },
      getRegistrations: function () { return $http.get(baseUrl + 'registrations'); },
      createRegistration: function (registration) { return $http.post(baseUrl + 'registrations', registration); }
    };
  });
})();
