# Workspace Reservation System SPA

A lightweight, high-performance Single Page Application (SPA) built using native JavaScript (Vanilla JS), Bootstrap via CDN, and a simulated REST API powered by JSON Server. This system allows corporate employees to manage and request workspace allocations while granting administrative staff the oversight to moderate, review, and modify bookings based on strict role privileges.

---

## Core Features Implemented

- **Authentic SPA Architecture:** High-speed dynamic view transitions using hash routing (`#login`, `#dashboard`, `#reservations`) without any full-page browser reloads.
- **Role-Based Authorization & Guards:** Route protection mechanisms that restrict views according to authorization tokens. Unauthenticated users are redirected back to the login gateway.
- **Comprehensive Reservations CRUD:** - **Standard Users:** Can submit new workspace requests, view exclusively their own previous requests, and modify or delete pending bookings.
  - **Administrators:** Gain absolute data visibility to oversee all corporate reservations, alter information, delete outdated bookings, and utilize direct fast-action controls to **Approve (✓)** or **Reject (✗)** requests on the fly.
- **Client-Side Session Retention:** State preservation using `localStorage` to keep users securely logged in across operational triggers.

---

## Project Architecture & Components

The application completely discards heavy node build dependencies or complex bundlers, relying on clean native ES modules compatible directly with modern browsers and Live Server extensions.

```text
workspace-reservation-spa/
│
├── db.json                        # REST API Simulated Database Data Source
├── index.html                     # Central Gateway & Global Script Bootstrapper
└── src/
    ├── main.js                    # Global System Initializer & Hook Listener
    ├── router.js                  # View-Routing Hub & Middleware Route Guards
    │
    └── views/
        ├── auth.js                # Login Form Controller & Session Sign-In/Out
        ├── dashboard.js           # Multi-Role Landing Screen Dynamic Component
        └── reservations.js        # Protected Reservations Data Grid & Interactive CRUD