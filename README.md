# AI-Powered Real-Time Chat Analytics Platform

## Overview

AI-Powered Real-Time Chat Analytics Platform is a real-time communication application that enables multiple users to chat, authenticate securely, store messages, and analyze chat activity.

The project combines backend development, networking concepts, database management, and data analytics to build a complete chat application.

## Features

### Real-Time Messaging
- Multi-client chat communication
- Instant message exchange
- Private messaging between users
- Active user tracking

### User Authentication
- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication

### Database Integration
- MongoDB database connection
- Stores user information
- Stores chat messages
- Stores user activity logs

### Chat Analytics Dashboard
- Message activity analysis
- User activity tracking
- Sentiment analysis
- Data visualization

## Technologies Used

### Backend
- Python
- FastAPI
- Flask

### Database
- MongoDB

### Security
- JWT Authentication
- bcrypt Password Hashing

### Data Analytics
- Pandas
- Matplotlib
- TextBlob
- Scikit-learn

### Frontend
- HTML
- CSS
- JavaScript
- 
## Project Structure
AI-Powered-Real-Time-Chat-Analytics-Platform

├── server.py         # Main server application
├── client.py         # Client-side chat program
├── auth.py           # Authentication module
├── db.py             # Database connection
├── analytics.py      # Chat analytics processing
├── dashboard.py      # Analytics dashboard
├── config.py         # Configuration settings
│
├── index.html # Frontend page
├── style.css # Frontend styling
└── script.js # Frontend functionality

## Installation

Install required dependencies:
pip install -r requirements.txt

## Running the Application

Start the FastAPI server:

python -m uvicorn server:app --reload

Run the client application:

python client.py

Start the analytics dashboard:

python dashboard.py

## Database

MongoDB is used for storing:

- User details
- Chat messages
- User activity logs

Database:
chatup_ai
Collections:

users
messages
activity

## Learning Outcomes

- Understanding client-server architecture
- Building real-time communication systems
- Developing REST APIs using FastAPI
- Implementing authentication and security
- Working with MongoDB database integration
- Performing data analytics and visualization
- Connecting frontend with backend services

## Future Enhancements

- AI chatbot integration
- End-to-end message encryption
- File sharing support
- Voice and video calling
- Cloud deployment
- Advanced AI-based chat analysis

## Author

Sanjana K L
