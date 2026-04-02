# Demo project with db caching with Redis
* NodeJS Express
* Redis
* PostgreSQL
* Wrk for perf testing

## Start the project
```bash
$docker-compose up -d --build
$docker-compose ps
```

## Run perf testing with incremental id 1-100000
```bash
$./perf_test.sh
```

## Migrate data from database to Redis
```bash
$docker-compose exec app node migrate_to_redis.js
```

## Run perf testing with incremental id 1-100000 after migrate data to Redis
```bash
$./perf_test.sh
```