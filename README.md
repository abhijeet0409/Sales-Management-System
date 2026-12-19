# Sales Management System

## Overview

The **Sales Management System** is designed to streamline and automate sales, billing, product management, and customer tracking. This project ensures efficient record management and real‑time insights to improve decision‑making and business operations.

## Features

* Product management (Add, edit, delete products)
* Customer management
* Sales creation & invoice generation
* Real‑time sales reports
* Secure login authentication
* Dashboard with business analytics

## Technologies Used

* **Frontend:** React / HTML / CSS / JavaScript
* **Backend:** Node.js / Express.js
* **Database:** MongoDB / MySQL
* **Authentication:** JWT / bcrypt
* **Version Control:** Git & GitHub

## Installation

```bash
git clone <repository-url>
cd sales-management-system
npm install
```

## Run Project

```bash
npm start
```

## API Endpoints (Sample)

| Method | Endpoint  | Description      |
| ------ | --------- | ---------------- |
| POST   | /login    | User login       |
| GET    | /products | Get all products |
| POST   | /sales    | Create new sale  |

## Project Structure

```
/Backend
  ├── models
  ├── controllers
  ├── routes
  └── config
/Frontend
  ├── src
      ├── components
      ├── pages
      └── utils
```

## Screenshots

(Add screenshots here)

## Future Enhancements

* Mobile App Integration
* GST/Tax calculation support
* Multi‑warehouse support
* Email invoice system

## Contributors

* **Abhijeet Sharma** – Developer

## License

This project is licensed under the MIT License.

## Build directory

Run these commands from a fresh clone. The application and its lockfile are in `Sales Management System/`, not the repository root.

```sh
cd "Sales Management System"
pnpm install --frozen-lockfile
pnpm run dev
```

Use the same directory as the base for a deployment build.
