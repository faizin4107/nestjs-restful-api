# Contact API Spec

## Create Contact

Endpoint: POST /api/contacts

Headers:
-   Authorization: token

Request Body:
```json
{
    "first_name": "",
    "last_name": "",
    "email": "",
    "phone": ""
}
```

Response Body (Success):
```json
{
    "data": {
        "id": 1,
        "first_name": "",
        "last_name": "",
        "email": "",
        "phone": ""
    }
}
```

Response Body (Failed):
```json
{
    "errors": ""
}
```
## Get Contact

Endpoint: GET /api/contacts/:contactId

Headers:
-   Authorization: token

Response Body:
```json
{
    "data": {
        "id": 1,
        "first_name": "",
        "last_name": "",
        "email": "",
        "phone": ""
    }
}
```

## Update Contact

Endpoint: PUT /api/contacts/:contactId

Headers:
-   Authorization: token

Request Body:
```json
{
    "first_name": "",
    "last_name": "",
    "email": "",
    "phone": ""
}
```

Response Body:
```json
{
    "data": {
        "id": 1,
        "first_name": "",
        "last_name": "",
        "email": "",
        "phone": ""
    }
}
```

## Remove Contact

Endpoint: DELETE /api/contacts/:contactId

Headers:
-   Authorization: token

Response Body:
```json
{
    "data": true
}
```

## Search Contact

Endpoint: GET /api/contacts

Headers:
-   Authorization: token

Query Params:
-   name: string, contact first name or last name (optional)
-   phone: string, contact phonr (optional)
-   email: string, contact email (optional)
-   page: number, default 1,
-   size: number, default 10

Response Body (Success):
```json
{
    "data": [
        {
            "id": 1,
            "first_name": "",
            "last_name": "",
            "email": "",
            "phone": ""
        },
        {
            "id": 2,
            "first_name": "",
            "last_name": "",
            "email": "",
            "phone": ""
        }
    ],
    "paging": {
        "current_page": 1,
        "total_page": 10,
        "size": 10
    }
}
```

Response Body (Failed):
```json
{
    "errors": ""
}
```