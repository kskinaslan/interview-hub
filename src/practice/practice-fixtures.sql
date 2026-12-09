-- Run once in a NEW, disposable PostgreSQL database, not a production database.
BEGIN;
CREATE TABLE departments (id integer PRIMARY KEY, name text NOT NULL);
CREATE TABLE employees (id integer PRIMARY KEY, name text NOT NULL, department_id integer REFERENCES departments(id), salary numeric(12,2) NOT NULL, hired_at date NOT NULL);
CREATE TABLE test_runs (id integer PRIMARY KEY, test_name text NOT NULL, status text NOT NULL CHECK (status IN ('passed','failed','skipped')), duration_ms integer NOT NULL, run_at timestamp NOT NULL);
CREATE TABLE customers (id integer PRIMARY KEY, name text NOT NULL, email text);
CREATE TABLE orders (id integer PRIMARY KEY, customer_id integer NOT NULL REFERENCES customers(id), total numeric(12,2) NOT NULL, status text NOT NULL, created_at timestamp NOT NULL);
INSERT INTO departments VALUES (1,'QA'),(2,'Engineering'),(3,'Support'),(4,'Research');
INSERT INTO employees VALUES (1,'Alex',1,85000,'2023-01-10'),(2,'Sam',1,95000,'2024-02-15'),(3,'Riley',2,110000,'2022-03-20'),(4,'Jordan',2,110000,'2025-01-05'),(5,'Taylor',3,65000,'2025-05-12');
INSERT INTO test_runs VALUES (1,'Login','passed',120,'2026-11-01 09:00:00'),(2,'Login','failed',180,'2026-11-02 09:00:00'),(3,'Orders','passed',250,'2026-11-01 10:00:00'),(4,'Orders','passed',200,'2026-11-02 10:00:00'),(5,'Reports','skipped',0,'2026-11-02 11:00:00'),(6,'Login','passed',130,'2026-11-02 09:00:00');
INSERT INTO customers VALUES (1,'Alex','alex@example.test'),(2,'Sam','sam@example.test'),(3,'Riley','ALEX@example.test'),(4,'Jordan',NULL);
INSERT INTO orders VALUES (1,1,25,'completed','2026-11-01 10:00:00'),(2,1,50,'pending','2026-11-01 10:00:00'),(3,2,100,'completed','2026-11-02 10:00:00'),(4,2,20,'completed','2026-11-03 10:00:00'),(5,3,70,'cancelled','2026-11-03 11:00:00');
COMMIT;
