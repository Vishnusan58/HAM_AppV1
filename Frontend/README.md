# Angular Frontend (Minimal scaffold)

This is a minimal Angular frontend scaffold for your backend. It's not a full `ng new` project; instead it provides source files you can drop into an Angular project or use as a starting point.

## What is included
- Basic routes and components for: Login, Register, Admin, Doctor, Patient, Booking.
- ApiService with example endpoints that assume your backend runs at http://localhost:8080
- Simple CSS and layout.

## How to use
1. Install Angular CLI if you don't have it:
   ```bash
   npm install -g @angular/cli
   ```
2. Create a new Angular project:
   ```bash
   ng new medical-frontend
   ```
3. Replace the contents of `src/` in the generated project with the `src/` folder from this scaffold.
4. Copy `package.json`, `angular.json` and `tsconfig.json` over (or merge dependencies).
5. Run:
   ```bash
   npm install
   ng serve
   ```
6. Open `http://localhost:4200`

## Notes & Next steps
- Update `ApiService.BASE_URL` to point to your backend.
- Wire up authentication tokens (store JWT in localStorage and add Authorization header).
- Create more components (manage patients, doctor appointments, medical records) following the patterns used.
- This scaffold intentionally keeps logic minimal so you can adapt it to your backend APIs.

