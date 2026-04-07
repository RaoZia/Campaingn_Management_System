const SUCCESS = {
  USER_REGISTER: "User Register Successfully",
  USER_LOGIN: "User Login Successfully",
  USER_UPDATED: "Record Update",
  CUSTOMER_ADD: "Customer Added !",
  ALL_CUSTOMERS: "All Customers!",
  CUSTOMER_BY_ID: "Get Customer By Id Success ",
  CUSTOMER_DELETED: "Customer Deleted Succesfully",
  CAMP_ADDED: "Campaign Added",
  ALL_CAMP: "All Campaign Fetched",
  ALL_CAMPTYPE: "All campaign types Fetched",
  CAMP_DELETED: "Campaign is deleted",
  CAMP_BYID: "Campaign By Id",
};

const ERROR = {
  USER_NOT_FOUND: "User Not Found",
  EMAIL_EXIST: "This Email is already registered",
  EMAIL_REQUIRED: "Email Field is required",
  INVALID_CAMPID: "Invalid campaign ID",
  INVALID_CUSTOMERID: "Invalid customer ID",
  TITLE: "Title is required",
  TITLE_LENGTH: "Title length must be between 3 to 20",
  SPECIAL_CHARACTER: "Special characters are not allowed",
  LATITUDE_REQUIRED: "Latitude, Longitude and Radius are required",
  LATITUDE_LIMIT: "Latitude must be between -90 and 90",
  LONGITUDE_LIMIT: "Longitude must be between -180 and 180",
  RADIUS_LIMIT: "Radius must be at least 100 meters",
  INVALID_CAMPTYPE: "Invalid camp type",
};

module.exports = {
  SUCCESS,
  ERROR,
};
