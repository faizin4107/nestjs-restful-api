# Address API Spec

## Create Address

Endpoint: POST /api/contacts/:contactId/addresses

Headers:
-   Authorization: token

Request Body:
```json
{
    "street": " optional",
    "city": " optional",
    "province": " optiona",
    "country": "",
    "postal_code": ""
}
```

Response Body: 
```json
{
    "data": {
        "id": 1,
        "street": " optional",
        "city": " optional",
        "province": " optiona",
        "country": "",
        "postal_code": ""
    }
}
```

## Get Adress

Endpoint: GET /api/contacts/:contactId/addresses/:addressId

Headers:
-   Authorization: token

Response Body: 
```json
{
    "data": {
        "id": 1,
        "street": " optional",
        "city": " optional",
        "province": " optiona",
        "country": "",
        "postal_code": ""
    }
}
```

## Update Address

Endpoint: PUT /api/contacts/:contactId/addresses/:addressId

Headers:
-   Authorization: token

Request Body:
```json
{
    "street": " optional",
    "city": " optional",
    "province": " optiona",
    "country": "",
    "postal_code": ""
}
```

Response Body: 
```json
{
    "data": {
        "id": 1,
        "street": " optional",
        "city": " optional",
        "province": " optiona",
        "country": "",
        "postal_code": ""
    }
}
```

## Remove Address

Endpoint: DELETE /api/contacts/:contactId/addresses/:addressId

Headers:
-   Authorization: token

Response Body: 
```json
{
    "data": true
}
```

## List Addresses

Endpoint: GET /api/contacts/:contactId/addresses

Headers:
-   Authorization: token

Response Body: 
```json
{
    "data": [
        {
            "id": 1,
            "street": " optional",
            "city": " optional",
            "province": " optiona",
            "country": "",
            "postal_code": ""
        },
        {
            "id": 2,
            "street": " optional",
            "city": " optional",
            "province": " optiona",
            "country": "",
            "postal_code": ""
        }
    ]
}
```