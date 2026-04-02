# API with DB and caching

## Flow
```
client -> REST API -> check data in caching -> if not found data, try to get data from db
```

## Technologies
* REST API nodejs with express
* DB with Postgres
* Caching with Redis
* Manage with docker compose

## API : GET /employee/:id
### Request
```GET /employee/1
```
### Response```json
{
    "id": 1,
    "name": "John Doe",
    "position": "Software Engineer",
    "department": "Engineering",
    "salary": 75000
}
```

## Database Schema
* Generate data for test 100,000 records
```sql
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    position VARCHAR(50) NOT NULL,    
    department VARCHAR(50) NOT NULL,
    salary INTEGER NOT NULL
);
```

## Caching Strategy
1. When a request is made to the API, it first checks if the employee data is available in Redis cache using the employee ID as the key.
2. If the data is found in the cache, it is returned immediately to the client.
3. If the data is not found in the cache, the API queries the Postgres database for the employee data.
4. If the data is found in the database, it is returned to the client and also stored in the Redis cache for future requests.
5. If the data is not found in the database, an appropriate error message is returned to the client.    
