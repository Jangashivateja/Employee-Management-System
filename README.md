# Employee Management System

Full-stack employee management app: ASP.NET Core Web API (.NET 10), EF Core, MySQL, and React (Vite).

## Features

- Add, view, update, and delete employees
- Search by name or department
- Validation and duplicate email prevention
- REST API with proper HTTP status codes

## Setup

Create an empty MySQL database named `employee_db`, then run:

```bash
cd EmployeeApi
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=localhost;Port=3306;Database=employee_db;User=root;Password=YOUR_PASSWORD"
dotnet ef database update
dotnet run
```

In a second terminal:

```bash
cd employee-ui
npm install
npm run dev
```

API runs on http://localhost:5235 and the app on http://localhost:5173.

## API

`GET/POST /api/employees` and `GET/PUT/DELETE /api/employees/{id}`
