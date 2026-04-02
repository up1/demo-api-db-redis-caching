CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    position VARCHAR(50) NOT NULL,
    department VARCHAR(50) NOT NULL,
    salary INTEGER NOT NULL
);

-- Seed 100,000 records
INSERT INTO employees (name, position, department, salary)
SELECT
    'Employee ' || i,
    (ARRAY['Software Engineer','Product Manager','Designer','Data Analyst','DevOps Engineer','QA Engineer','Team Lead','Architect'])[1 + (i % 8)],
    (ARRAY['Engineering','Product','Design','Data','Operations','Quality','Management','Platform'])[1 + (i % 8)],
    40000 + (i % 60001)
FROM generate_series(1, 100000) AS s(i);
