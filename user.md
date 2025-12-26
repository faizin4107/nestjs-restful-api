# User API Spec

## Register

Endpoint: POST /api/users

Request Body:

```json
{
  "username": "",
  "password": "",
  "name": ""
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "",
    "name": ""
  }
}
```

Response Body (Failed):

```json
{
  "errors": ""
}
```

## Login User

Endpoint: POST /api/users/login

Request Body:

```json
{
  "username": "",
  "password": ""
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "",
    "name": "",
    "token": ""
  }
}
```

Response Body (Failed):

```json
{
  "errors": ""
}
```

## Get User

Endpoint: GET /api/users/current

Headers:
-   Authorization: token

Response Body (Success):

```json
{
  "data": {
    "username": "",
    "name": "",
    "token": ""
  }
}
```

Response Body (Failed):

```json
{
  "errors": ""
}
```

## Update User

Endpoint: PATCH /api/users/current

Headers:
-   Authorization: token

Request Body:

```json
{
  "password": "", // Optional
  "name": "" // Optional
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "",
    "name": ""
  }
}
```

Response Body (Failed):

```json
{
  "errors": ""
}
```

## Logout User

Endpoint: DELETE /api/users/current

Headers:
-   Authorization: token

Response Body (Success):

```json
{
  "data": true
}
```
