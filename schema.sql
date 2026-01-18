-- SQL Schema for Factory Payroll System

-- Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) CHECK (role IN ('admin', 'employee')) NOT NULL
);

-- Outlets Table
CREATE TABLE outlets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location TEXT
);

-- Departments Table
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- Positions Table
CREATE TABLE positions (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    department_id INTEGER REFERENCES departments(id)
);

-- Employees Table
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    employee_code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    salary_type VARCHAR(20) CHECK (salary_type IN ('HOURLY', 'DAILY', 'MONTHLY')) NOT NULL,
    hourly_rate DECIMAL(10, 2),
    daily_rate DECIMAL(10, 2),
    monthly_salary DECIMAL(10, 2),
    department_id INTEGER REFERENCES departments(id),
    position_id INTEGER REFERENCES positions(id),
    outlet_id INTEGER REFERENCES outlets(id),
    user_id INTEGER REFERENCES users(id),
    joining_date DATE DEFAULT CURRENT_DATE
);

-- Attendance Table (Face Recognition Ready)
CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER REFERENCES employees(id),
    date DATE NOT NULL,
    check_in_time TIMESTAMP,
    check_out_time TIMESTAMP,
    hours_worked DECIMAL(5, 2),
    source VARCHAR(20) CHECK (source IN ('FACE_RECOGNITION', 'CSV', 'MANUAL')) DEFAULT 'FACE_RECOGNITION'
);

-- Payroll Table
CREATE TABLE payroll (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER REFERENCES employees(id),
    month VARCHAR(20) NOT NULL,
    year INTEGER NOT NULL,
    total_hours DECIMAL(10, 2),
    total_days INTEGER,
    gross_salary DECIMAL(15, 2) NOT NULL,
    generated_at TIMESTAMP DEFAULT CURRENT_DATE
);
