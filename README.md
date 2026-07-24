# 🔐 Secure Login System

A secure user authentication web application built with **Flask**, **SQLite**, **SQLAlchemy**, and **Flask-Bcrypt**.

## Features

- User Registration
- User Login
- Password Hashing using Bcrypt
- SQL Injection Protection using SQLAlchemy ORM
- Session Management with Flask-Login
- Secure Logout
- Responsive User Interface

## Technologies Used

- Python
- Flask
- SQLite
- SQLAlchemy
- Flask-Bcrypt
- Flask-Login
- HTML
- CSS

## Project Structure

```
secure-login-system/
│
├── app.py
├── database.py
├── models.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   └── dashboard.html
│
├── static/
│   └── style.css
│
└── database/
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/secure-login-system.git
cd secure-login-system
```

### 2. Create a virtual environment

```bash
python3 -m venv venv
```

### 3. Activate the virtual environment

Linux/macOS

```bash
source venv/bin/activate
```

Windows

```bash
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the application

```bash
python3 app.py
```

Open your browser and visit:

```
http://127.0.0.1:5000
```

## Security Features

- Passwords are securely hashed using Bcrypt.
- SQLAlchemy ORM helps prevent SQL Injection.
- User sessions are securely managed using Flask-Login.
- Protected routes require authentication.
- Users can safely log out to end their session.

## License

This project is developed for educational and internship purposes.
