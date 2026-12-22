# Spotlight API Contract

## Primary Resource: Stylists

The primary resource for Spotlight is the hairstylist profile.

A stylist profile will contain information such as the stylist's name, location, specialties, and bio. Customers will eventually use the React front end to search for stylists and view their information.

For Milestone 2, stylist data will be stored in memory or in a JSON file instead of a database.

### Example Stylist

```json
{
  "id": 1,
  "name": "Berry Hands",
  "location": "Sharon, MA",
  "specialties": "Braids",
  "bio": "Protective styling and braiding services."
}
```

## GET /api/stylists

Returns a list of all stylists.

### Request

No request body is required.

### Success Response

**Status:** `200 OK`

```json
{
  "data": [
    {
      "id": 1,
      "name": "Berry Hands",
      "location": "Sharon, MA",
      "specialties": "Braids",
      "bio": "Protective styling and braiding services."
    }
  ]
}
```

### Error Response

**Status:** `500 Internal Server Error`

```json
{
  "error": {
    "code": "SERVER_ERROR",
    "message": "Unable to retrieve stylists."
  }
}
```

## GET /api/stylists/:id

Returns one stylist based on the stylist's ID.

### Request

No request body is required.

The stylist ID is included in the URL.

Example:

`GET /api/stylists/1`

### Success Response

**Status:** `200 OK`

```json
{
  "data": {
    "id": 1,
    "name": "Berry Hands",
    "location": "Sharon, MA",
    "specialties": "Braids",
    "bio": "Protective styling and braiding services."
  }
}
```

### Error Response

**Status:** `404 Not Found`

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Stylist not found."
  }
}
```

## POST /api/stylists

Creates a new stylist.

### Request

**Content-Type:** `application/json`

```json
{
  "name": "Nia Styles",
  "location": "Boston, MA",
  "specialties": "Braids, Natural Hair",
  "bio": "Braiding and natural hair services."
}
```

### Success Response

**Status:** `201 Created`

```json
{
  "data": {
    "id": 2,
    "name": "Nia Styles",
    "location": "Boston, MA",
    "specialties": ["Braids", "Natural Hair"],
    "bio": "Braiding and natural hair services."
  }
}
```

### Error Response

**Status:** `400 Bad Request`

```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Name, location, and specialties are required."
  }
}
```

## PATCH /api/stylists/:id

Updates one or more fields for an existing stylist.

### Request

**Content-Type:** `application/json`

Example:

```json
{
  "location": "Cambridge, MA",
  "specialties": "Braids, Locs"
}
```

### Success Response

**Status:** `200 OK`

```json
{
  "data": {
    "id": 1,
    "name": "Berry Hands",
    "location": "Cambridge, MA",
    "specialties": "Braids, Locs",
    "bio": "Protective styling and braiding services."
  }
}
```

### Error Response

**Status:** `404 Not Found`

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Stylist not found."
  }
}
```

## DELETE /api/stylists/:id

Deletes an existing stylist.

### Request

No request body is required.

The stylist ID is included in the URL.

Example:

`DELETE /api/stylists/1`

### Success Response

**Status:** `204 No Content`

No response body is returned.

### Error Response

**Status:** `404 Not Found`

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Stylist not found."
  }
}

```

### POST /login

Verifies login information

### Request

**Content-Type:** `application/json`

```json
{
  "email": "test@email.com",
  "password": "password22"
}
```


### Success Response

**Status:** `200 Request was successful`

```json
{
  "message": "Login successful"
}
```

### Error Response

**Status:** `400 Bad Request`

```json
{
  "error": {
    "message": "Invalid input"
  }
}
```

**Status:** `401 Unauthorized user`

```json
{
  "error": {
    "message": "Invalid email or password"
  }
}
```

### POST /register
Registers a standard user account. Note this is different from a stylist account. 

### Request

**Content-Type:** `application/json`

```json
{
  "username": "user123",
  "email": "test@email.com",
  "password": "password22"
}
```


### Success Response

**Status:** `201 User was successfully created`

### Error Response

**Status:** `400 Bad Request`

```json
{
  "error": {
    "message": "Provide a username, email, and password of at least 8 characters"
  }
}
```

**Status:** `409 Username or email already registered`

```json
{
  "error": {
    "message": "Username or email already exists"
  }
}
```
