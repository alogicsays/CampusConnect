(function () {
  'use strict';
  angular.module('campusConnectApp').controller('MainController', function ($scope, $timeout, CampusApi) {
    $scope.view = 'home';
    $scope.currentSemester = 'SPRING 2027';
    $scope.categories = ['Academic', 'Arts & Culture', 'Career', 'Community', 'Sports & Wellness', 'Technology'];
    $scope.events = []; $scope.registrations = [];
    $scope.registration = { participants: 1, eventName: '' };
    $scope.eventDraft = {};
    $scope.eventSearch = function (event) {
      var text = ($scope.searchText || '').toLowerCase();
      var categoryMatches = !$scope.selectedCategory || event.category === $scope.selectedCategory;
      var textMatches = !text || [event.name, event.venue, event.description, event.category].join(' ').toLowerCase().indexOf(text) !== -1;
      return categoryMatches && textMatches;
    };
    function message(type, text) { $scope[type] = text; $timeout(function () { $scope[type] = ''; }, 4000); }
    function loadEvents() {
      $scope.loading = true;
      CampusApi.getEvents().then(function (response) { $scope.events = response.data; }, function () { $scope.errorMessage = 'We could not load events. Please check that JSON Server is running.'; }).finally(function () { $scope.loading = false; });
    }
    function loadRegistrations() {
      $scope.loadingRegistrations = true;
      CampusApi.getRegistrations().then(function (response) { $scope.registrations = response.data; }, function () { $scope.adminError = 'Could not load registrations from the API.'; }).finally(function () { $scope.loadingRegistrations = false; });
    }
    $scope.setView = function (view) { $scope.view = view; if (view === 'admin') { loadRegistrations(); } window.scrollTo(0, 0); };
    $scope.openRegistration = function (event) { $scope.registration.eventName = event.name; $scope.registrationSuccess = ''; $scope.registrationError = ''; $timeout(function () { document.getElementById('register').scrollIntoView({ behavior: 'smooth' }); }); };
    $scope.submitRegistration = function (form) {
      if (form.$invalid) { angular.forEach(form.$error, function (fields) { angular.forEach(fields, function (field) { field.$setTouched(); }); }); return; }
      $scope.submitting = true;
      var payload = angular.copy($scope.registration); payload.status = 'Registered';
      CampusApi.createRegistration(payload).then(function () { $scope.registrationSuccess = 'You are registered for ' + payload.eventName + '. We look forward to seeing you there!'; $scope.registration = { participants: 1, eventName: '' }; form.$setPristine(); form.$setUntouched(); loadRegistrations(); }, function () { $scope.registrationError = 'Registration could not be saved. Please try again.'; }).finally(function () { $scope.submitting = false; });
    };
    $scope.editEvent = function (event) { $scope.editingEvent = event.id; $scope.eventDraft = angular.copy(event); window.scrollTo(0, 0); };
    $scope.cancelEdit = function () { $scope.editingEvent = null; $scope.eventDraft = {}; };
    $scope.saveEvent = function (form) {
      if (form.$invalid) { return; }
      $scope.savingEvent = true;
      var request = $scope.editingEvent ? CampusApi.updateEvent($scope.eventDraft) : CampusApi.createEvent($scope.eventDraft);
      request.then(function () { message('adminSuccess', $scope.editingEvent ? 'Event updated successfully.' : 'New event added successfully.'); $scope.cancelEdit(); form.$setPristine(); form.$setUntouched(); loadEvents(); }, function () { message('adminError', 'The event could not be saved. Please try again.'); }).finally(function () { $scope.savingEvent = false; });
    };
    $scope.deleteEvent = function (event) {
      if (!window.confirm('Delete “' + event.name + '”? This cannot be undone.')) { return; }
      CampusApi.deleteEvent(event.id).then(function () { message('adminSuccess', 'Event deleted successfully.'); loadEvents(); }, function () { message('adminError', 'The event could not be deleted. Please try again.'); });
    };
    loadEvents(); loadRegistrations();
  });
})();
