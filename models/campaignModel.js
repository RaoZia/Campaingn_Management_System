class campaignModel {
  camp_title;
  camp_message;
  camp_type;
  scheduleDate;
  location_name;
  latitude;
  longitude;
  radius;

  // ########################### Setters ################################
  set campTitle(value) {
    this.camp_title = value;
  }

  set campMessage(value) {
    this.camp_message = value;
  }

  set campType(value) {
    this.camp_type = value;
  }
  set scheduleDate(value) {
    this.scheduleDate = value;
  }

  set locationName(value) {
    this.location_name = value;
  }
  set latitude(value) {
    this.latitude = value;
  }
  set longitude(value) {
    this.longitude = value;
  }
  set radius(value) {
    this.radius = value;
  }

  // ########################### Getters ################################

  get campTitle() {
    return this.camp_title;
  }

  get campMessage() {
    return this.camp_message;
  }

  get campType() {
    return this.camp_type;
  }

  get scheduleDate() {
    return this.scheduleDate;
  }

  get locationName() {
    return this.location_name;
  }
  get latitude() {
    return this.latitude;
  }
  get longitude() {
    return this.longitude;
  }
  get radius() {
    return this.radius;
  }
}
module.exports = campaignModel;
