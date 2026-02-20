# SCMS Full-Stack

This is a full-stack Supply Chain Management System with a Django backend and a React frontend.

## Prerequisites

- Python 3.10+
- Node.js 16+
- pip
- npm

## Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Create a virtual environment:
    ```bash
    python -m venv venv
    ```
3.  Activate the virtual environment:
    -   On Windows:
        ```bash
        .\venv\Scripts\activate
        ```
    -   On macOS/Linux:
        ```bash
        source venv/bin/activate
        ```
4.  Install the Python dependencies:
    ```bash
    pip install -r requirements.txt
    ```
5.  Create a `.env` file in the `backend` directory and add the following environment variables:
    ```
    SECRET_KEY=your-secret-key
    DATABASE_URL=your-database-url
    DEBUG=True
    ```
6.  Run the database migrations:
    ```bash
    python manage.py migrate
    ```
7.  Start the backend development server:
    ```bash
    python manage.py runserver
    ```
    The backend will be available at `http://127.0.0.1:8000`.

## Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install the Node.js dependencies:
    ```bash
    npm install
    ```
3.  Start the frontend development server:
    ```bash
    npm run dev
    ```
    The frontend will be available at `http://localhost:5173`.

## Running Both Services Simultaneously

You can open two terminal windows, one for the backend and one for the frontend, and run the respective start commands in each.
