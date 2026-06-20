# 🛍️ E-Shop — Angular E-Commerce App

A modern, responsive e-commerce front-end built with **Angular 20** (Standalone Components + new control flow syntax), powered by the [Fake Store API](https://fakestoreapi.com/).

![Angular](https://img.shields.io/badge/Angular-20-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📸 Screenshots & Preview
 
Here is a look at the application interface:

### 🏠 Home Page
<table>
  <tr>
    <td width="50%" align="center"><b>Hero & Welcome Showcase</b></td>
    <td width="50%" align="center"><b>Featured Products & Services</b></td>
  </tr>
  <tr>
    <td><img src="screenshots/home_1.png" width="100%" alt="Home Page Main"></td>
    <td><img src="screenshots/home_2.png" width="100%" alt="Home Page Features"></td>
  </tr>
</table>

<br>

### 🗂️ Categories & Filtering
![Category Page](screenshots/categories.png)

---

## ✨ Features

- 🏠 **Home page** — hero section, category highlights, featured products, promo banner
- 🗂️ **Categories page** — browse all product categories with live product counts
- 🛒 **Products listing** — filterable by category via query params
- 🔍 **Product details** — individual product view
- 🔐 **Auth** — login & register pages
- 🛠️ **Admin dashboard** — separate admin layout with its own routes (home, products)
- 📱 Fully responsive, mobile-first design
- ⚡ Lazy-loaded feature routes for better performance

---

## 🧰 Tech Stack

| Layer        | Technology                                      |
|--------------|--------------------------------------------------|
| Framework    | Angular 20 (Standalone Components)               |
| Language     | TypeScript                                       |
| Styling      | CSS + Bootstrap 5                                |
| HTTP / Data  | Angular `HttpClient`                             |
| Backend (API)| [Fake Store API](https://fakestoreapi.com/)      |
| Routing      | Angular Router (lazy-loaded child routes)        |

---

## 📂 Project Structure

```text
src/
└── app/
    ├── Core/                          # Singleton services, guards, and global interceptors
    │   ├── gurds\interceptors/        # Global security guards and HTTP interceptors
    │   ├── services/                  # Core application-wide services
    │   └── env.ts                     # Environment configurations
    │
    ├── Features/                      # Standalone feature modules (Page components)
    │   ├── about/                     # About Us page
    │   ├── Auth/                      # Authentication (Login & Register)
    │   ├── dashboard-home/            # Admin dashboard home/analytics page
    │   ├── dashboard-product-list/    # Admin inventory & product management
    │   ├── home/                      # Client-facing store main page
    │   ├── not-found/                 # Custom 404 Error page
    │   ├── product-categories/        # Product category catalog browsing
    │   ├── product-details/           # Single product detail view
    │   └── product-list/              # All products listing with dynamic filtering
    │
    ├── Layouts/                       # Layout shells with nested routing routing
    │   ├── adminLayout/               # Admin Dashboard Back-office Layout
    │   │   ├── admin-layout/          # Admin main wrapper component
    │   │   ├── sidebar/               # Admin navigation sidebar
    │   │   └── admin-routs.ts         # Nested admin sub-routes
    │   │
    │   └── websiteLayout/             # Public Storefront Layout
    │       ├── footer/                # Client site global footer
    │       ├── layout/                # Client site main wrapper component
    │       ├── navbar/                # Sticky modern e-commerce header navigation
    │       └── website-routes.ts      # Nested public storefront sub-routes
    │
    ├── Shared/                        # Reusable components, pipes, directives, and models
    │   ├── Components/                # UI presentation components (Product Card, Spinners)
    │   ├── Directives/                # Custom structural or attribute directives
    │   ├── Models/                    # TypeScript interfaces/types (Product, User, Cart)
    │   └── Pipes/                     # Custom data formatting pipes (Currency, Text truncation)
    │
    ├── app.config.ts                  # Application global configuration & routing providers
    ├── app.css                        # Application global styles
    ├── app.html                       # Core root layout template
    └── app.routes.ts                  # Root application router outlet definitions


## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Angular CLI](https://angular.dev/tools/cli) v20

```bash
npm install -g @angular/cli@20
```

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>

# Install dependencies
npm install

# Run the development server
ng serve
```

The app will be available at **http://localhost:4200/**.

---

## 🔌 API Reference

This project consumes the public [Fake Store API](https://fakestoreapi.com/) for all product data:

| Endpoint                                   | Description                  |
|---------------------------------------------|-------------------------------|
| `GET /products`                             | Get all products              |
| `GET /products/:id`                         | Get a single product          |
| `GET /products/categories`                  | Get all category names        |
| `GET /products/category/:categoryName`      | Get products by category      |

No API key required.

---

## 🗺️ Routes

| Path                      | Description                |
|----------------------------|-----------------------------|
| `/home`                    | Home page                  |
| `/categories`              | All categories              |
| `/Products`                | Product list (filterable)  |
| `/Products/:id`            | Product details             |
| `/about`                   | About page                  |
| `/login`                   | Login page                  |
| `/register`                | Register page               |
| `/admin/home`              | Admin dashboard home        |
| `/admin/products`          | Admin product management    |
| `**`                       | 404 Not Found                |

---

## 📦 Build

```bash
ng build
```

Build artifacts will be output to the `dist/` directory.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. Feel free to open a pull request or an issue.

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgements

- [Fake Store API](https://fakestoreapi.com/) for the free e-commerce backend data
- [Angular](https://angular.dev/) team for the framework
