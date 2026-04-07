class customerModel {
  customer_name;
  customer_email;
  customer_contact;
  location_name;
  latitude;
  longitude;
  radius;

  // ########################### Setters ################################
  set customerName(value) {
    this.customer_name = value;
  }

  set customerEmail(value) {
    this.customer_email = value;
  }

  set customerContact(value) {
    this.customer_contact = value;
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

  // ################################ Getters ################################
  get customerName() {
    return this.customer_name;
  }

  get customerEmail() {
    return this.customer_email;
  }

  get customerContact() {
    return this.customer_contact;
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

module.exports = customerModel;
