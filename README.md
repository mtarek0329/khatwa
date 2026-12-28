# Khatwa

Khatwa means "step" in Arabic. It is a job board where employers post listings, job seekers apply, and admins manage users. University team project.

**Stack:** Node.js, Express, MySQL, JWT, bcrypt, HTML/CSS/JavaScript

## Features

- Register and log in, with JWT authentication and hashed passwords
- Three roles: job seeker, employer and admin
- Employers create, edit and delete their own listings and review applications
- Job seekers browse listings and apply
- Admins manage users, roles and categories, with an activity log

## Run it

You need Node.js 18+ and MySQL or MariaDB.

```bash
npm install
mysql -u root -p < schema.sql
cp .env.example .env    # then set your database password and SECRET_KEY
npm start
```

The API runs on `http://localhost:3000`. Open `htmls/index.html` in a browser for the interface.

## Main endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | Public |
| GET | `/api/listings` | Public |
| POST | `/api/listings/create` | Employer |
| POST | `/api/applications/apply` | Job seeker |
| PUT | `/api/applications/:id/status` | Employer |
| GET | `/api/admin/users`, `/api/admin/logs` | Admin |

## Admin accounts

- Registration only creates job seekers and employers. To create the first admin, register an account and then run `UPDATE users SET role = 'admin' WHERE email = 'you@example.com';` in MySQL.
