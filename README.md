# Campaigns API

This project is a small backend service for managing users, customers, and campaigns. It is built with Node.js and Express, talks to a MySQL database, and exposes a JSON API. You can open interactive API documentation while the server is running at:

http://localhost:3000/api-docs

(If you change the port in your environment, use that port instead.)

---

## How a request moves through the app

When someone calls an endpoint, the flow is usually simple and predictable:

1. **Routes** (`routes/`) define the URL and HTTP method and attach any middleware (for example checking a login token).
2. **Controllers** (`controllers/`) read the request, call the right service, and send back the response.
3. **Services** (`services/`) hold the real logic: validation, SQL queries, and turning database rows into something the API returns.
4. **Models** (`models/`) are light objects that carry fields for a user, customer, or campaign while data is passed around.

Configuration for the database pool lives in `configs/db.js`. Swagger is set up in `configs/swagger.js`.

---

## Users

Users are the people who sign in and then manage customers and campaigns. In the database they are stored in **`tbl_users`**.

**Register** creates a new row with a unique id, name, email, and a hashed password (passwords are not stored in plain text).

**Login** checks the email and password against **`tbl_users`**. If they match, the API returns a JWT (a signed token). Most other routes expect that token in the header:

`Authorization: Bearer <your token here>`

The token is short-lived (about one hour in the current code), so clients need to log in again when it expires.

---

## Customers

Customers are contacts you store with name, email, phone, and a geographic area. They live mainly in **`tbl_customers`**, with their map-related data in **`tbl_customers_locations`**.

When you add a customer, the service:

1. Inserts the customer into **`tbl_customers`**.
2. Inserts one location row into **`tbl_customers_locations`** (location-friendly name, latitude, longitude, radius).
3. Updates the customer row to point at that location.

List and detail responses join customers to their location and to the user who added them (`tbl_users`), so you can see who created the record.

Updating a customer changes both the core fields and the matching location row. Deleting is implemented as a soft delete: the row in **`tbl_customers`** is marked inactive (`status`) rather than removed from the database, so history is easier to preserve.

Customer ids in URLs and responses use the standard UUID text form (with dashes). Invalid id formats are rejected for lookups by id.

---

## Campaigns

A campaign is something like a scheduled message or promotion tied to a type, a schedule, and a place on the map.

Core campaign data goes in **`tbl_campaigns`**. Each campaign has a matching row in **`tbl_camp_locations`** for `location_name`, `latitude`, `longitude`, and `radius`. The type of campaign references **`tbl_camp_type`** (for example type id and type name).

When a new campaign is saved, the code also writes a summary row to **`tbl_camp_logs`** (`total`, `sent`, `percentage`, and who added it), so you have a simple trail per campaign creation.

Listing and fetching campaigns joins **`tbl_campaigns`** with **`tbl_camp_locations`**, **`tbl_camp_type`**, and **`tbl_users`**, so each payload can include location, type name, and the user who added the campaign.

Campaign titles are validated: length limits and allowed characters are checked before insert or update. Deletes are soft deletes on **`tbl_campaigns`** (`status`), similar to customers.

There is also **`tbl_activitylog`** in the project constants for activity logging at the database level; wire your schema or future features to it as needed.

---

## UUIDs: why and how

The app does not rely on auto-increment integers as the main public identifiers. Instead it generates **UUID v4** values for primary keys (and for some related records like location rows and log rows).

In code, `utils/uuid.js`:

- Creates a new UUID and exposes it in two useful forms: **text** (uppercase, with dashes) for APIs and humans, and **binary** (16 bytes) for efficient storage in MySQL.
- Can convert a UUID **string** from the client back into binary for queries.

So the database often stores `BINARY(16)` (or equivalent) for ids, while clients and Swagger examples use the readable string form. When you send an id in the path or body, use the normal UUID string format.

Campaign **types** are referenced by id as well: the client sends the campaign type as a UUID string, and the backend converts it to binary to match **`tbl_camp_type`**.

---

## Latitude, longitude, and radius

Locations are not free-form strings only. For both customers and campaigns, the service expects:

- **Latitude** between -90 and 90  
- **Longitude** between -180 and 180  
- **Radius** that is at least **100** (the code treats smaller values as invalid)

All three must be present when the rules run; missing values are rejected with a clear error message. The friendly **`location_name`** is stored alongside these numbers so people can read a place name even when coordinates are used for mapping or geofencing later.

---

## Database tables (names used in code)

These names are centralized in `constants/tableNames.js`:

| Constant in code     | Table name                 |
|---------------------|----------------------------|
| USERS               | tbl_users                  |
| CUSTOMERS           | tbl_customers              |
| CUSTOMER_LOCATION   | tbl_customers_locations    |
| CAMPAIGNS           | tbl_campaigns              |
| CAMPAIGNS_LOCATIONS | tbl_camp_locations         |
| CAMPAIGN_LOGS       | tbl_camp_logs              |
| ACTIVITY_LOGS       | tbl_activitylog            |
| CAMPAIGN_TYPES      | tbl_camp_type              |

Your MySQL schema should define columns compatible with what the services expect (including generated or stored text forms of UUIDs such as `*_id_text` where the queries use them).

---

## Environment variables

The app expects at least:

- **DB_HOST**, **DB_USER**, **DB_PASS**, **DB_NAME** for MySQL (`configs/db.js`)
- **SECRET** for signing JWTs (`middlewares/authMiddleware.js` and login)
- **PORT** (optional; defaults to 3000 if not set)

Use a `.env` file or your host’s environment configuration. Do not commit real passwords or secrets to version control.

---

## Running the project

Install dependencies:

`npm install`

Start the server from the project root (adjust if your entry file path differs):

`node src/server.js`

Then use the API Base URL (for example `http://localhost:3000`) and open `/api-docs` to try the documented endpoints.

---

## Summary

This service connects **users**, **customers**, and **campaigns** in MySQL, protects most routes with **JWT** auth, documents itself with **Swagger**, and uses **UUIDs** (binary in the database, strings in the API) for stable identifiers. **Locations** always pair a human-readable name with validated **latitude**, **longitude**, and **radius** so geographic data stays consistent across customers and campaigns.
