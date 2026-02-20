# Deployment Instructions

This document provides instructions on how to deploy the SCMS application.

## Prerequisites

- Python 3.11 or higher
- Node.js 20.x or higher
- A PostgreSQL database

## Backend Deployment

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Set up the backend environment:**
    ```bash
    cd backend
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    pip install -r requirements.txt
    ```

3.  **Configure environment variables:**
    Create a `.env` file in the `backend` directory and add the following:
    ```
    SECRET_KEY=<your-secret-key>
    DEBUG=False
    DATABASE_URL=<your-database-url>
    GEMINI_API_KEY=<your-gemini-api-key>
    RESEND_API_KEY=<your-resend-api-key>
    ```
    **Note:** The `DATABASE_URL` should be in the format `postgres://USER:PASSWORD@HOST:PORT/NAME`.

4.  **Run database migrations:**
    ```bash
    python manage.py migrate
    ```

5.  **Collect static files:**
    ```bash
    python manage.py collectstatic
    ```

6.  **Run the production server:**
    It is recommended to use a production-ready web server like Gunicorn or uWSGI.
    ```bash
    gunicorn scm_core.wsgi:application
    ```

## Frontend Deployment

1.  **Set up the frontend environment:**
    ```bash
    cd frontend
    npm install
    ```

2.  **Configure environment variables:**
    The frontend does not require any environment variables for the build process. The API URL is hardcoded in `src/services/api.js`. For a production deployment, you should consider making this configurable.

3.  **Build the frontend:**
    ```bash
    npm run build
    ```
    The production-ready files will be in the `frontend/dist` directory.

4.  **Serve the frontend:**
    The `frontend/dist` directory can be served by a static file server like Nginx or integrated with the Django backend.
