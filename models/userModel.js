class userModel {
  user_name;
  user_email;
  password;

  // ########################### Setters ################################
  set userName(value) {
    this.user_name = value;
  }
  set userEmail(value) {
    this.user_email = value;
  }
  set password(value) {
    this.password = value;
  }

  // ########################### Getters ################################
  get userName() {
    return this.user_name;
  }
  get userEmail() {
    return this.user_email;
  }
  get password() {
    return this.password;
  }
}
module.exports = userModel;
