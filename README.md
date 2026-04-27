# Full-Stack E-Commerce Product Web Application

## Tech Stack
* **Backend:** Spring Boot, Spring Security OAuth2, Spring Data JPA, MySQL, JJWT, Cloudinary API.
* **Frontend:** Next.js (App Router), React, TypeScript, TailwindCSS.

## Project Structure
* `/backend`: Complete Spring Boot REST API.
* `/frontend`: Next.js frontend project.

## Step-by-Step Setup Instructions

### 1. Database Setup
* Ensure MySQL is installed and running (`localhost:3306`).
* Create a database named `ecommerce`:
  ```sql
  CREATE DATABASE ecommerce;
  ```

### 2. Backend Configuration
1. Navigate to `/backend`.
2. Copy `.env.example` to `.env` (or set environment variables in your system/IDE).
3. Fill in the values for:
   * **Database:** `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`.
   * **Google OAuth2:** Obtain `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` from [Google Cloud Console](https://console.cloud.google.com/).
     * *Important:* Set Authorised redirect URI to `http://localhost:8080/login/oauth2/code/google`.
   * **JWT:** Generate a secure random string for `JWT_SECRET`.
   * **Cloudinary:** Register at [Cloudinary](https://cloudinary.com/) and provide `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
4. Run the application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   *The backend will run on `http://localhost:8080`.*

### 3. Frontend Configuration
1. Navigate to `/frontend`.
2. Copy `.env.local.example` to `.env.local` to define backend base URL.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the frontend:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:3000`.*

### 4. Setting up Admin Role
1. Sign in via Google once to automatically register your account in the system (defaults to `ROLE_USER`).
2. Access your MySQL database and change your account to admin:
   ```sql
   UPDATE users SET role = 'ROLE_ADMIN' WHERE email = 'your.email@gmail.com';
   ```
3. On your next login, you will receive an admin JWT and have access to all `GET`, `POST`, `PUT`, `DELETE` operations on `/api/products` and `/api/settings`.

## Security Features
* **Stateless JWT Sessions**: Replaced default OAuth2 JSESSIONID with stateless JWTs.
* **Controller Method Security**: `@PreAuthorize("hasRole('ADMIN')")` safeguards admin actions.
* **Safe Image Handling**: Images are streamed through backend to hide third-party API keys.
