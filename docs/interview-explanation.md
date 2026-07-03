# FoodFleet AI Interview Explanation

## Two-Minute Project Explanation

FoodFleet AI is a full-stack intelligent food delivery and restaurant management platform. It supports four roles: customer, restaurant owner, delivery partner, and admin. Customers can search food, add items to a cart, place orders, pay through Stripe test mode, track order status live, and get AI-based recommendations. Restaurant owners manage menus, update live orders, view sales, forecast demand, analyze review sentiment, and see inventory alerts. Delivery partners update pickup and delivery status while sending simulated live location updates. Admins manage users, restaurants, orders, and platform analytics.

The project is not only a CRUD app. It combines a React frontend, Express backend, MongoDB database, Socket.IO real-time events, a Python FastAPI AI service, Swagger documentation, Docker Compose, seed data, and tests.

## Architecture Explanation

The frontend is built with React, Vite, Tailwind CSS, Zustand, React Router, Axios, Socket.IO client, and Recharts. The backend is Node.js with Express, JWT authentication, role-based middleware, Mongoose models, REST APIs, Swagger docs, and Socket.IO. MongoDB stores users, restaurants, menu items, orders, reviews, and offers. The AI service is a separate Python FastAPI microservice using Pandas, NumPy, and Scikit-Learn.

The backend acts as the central gateway. It handles authentication, validates inputs, checks permissions, reads/writes MongoDB, emits real-time events, creates Stripe Checkout Sessions, and calls the AI service when intelligence is needed.

## AI/ML Feature Explanation

Food recommendation uses a hybrid idea. Content-based scoring compares cuisine, category, price, veg/non-veg, spice level, and rating. It also considers the customer's order history so repeated preferences influence the result.

Demand forecasting uses historical order features such as dish, restaurant, date, day of week, time slot, festival flag, price, and recent demand. The AI service trains a RandomForestRegressor from CSV data when possible and falls back to a transparent heuristic if a model is unavailable.

Sentiment analysis classifies reviews into positive, neutral, or negative. It also detects the aspect: food, delivery, packaging, price, or hygiene.

ETA prediction estimates delivery time using distance, order size, preparation time, traffic level, and rider availability.

Inventory alerts convert demand signals into business actions, such as increasing paneer stock or discounting low-demand dessert inventory.

## Database Design Explanation

The main collections are:

- `users`: customers, restaurant owners, delivery partners, admins
- `restaurants`: restaurant profile, owner link, approval status, cuisines, rating
- `menuitems`: food item metadata, price, veg/non-veg, spice level, preparation time
- `orders`: customer, restaurant, rider, items, payment status, order status, timeline, ETA
- `reviews`: rating, comment, sentiment, aspect
- `offers`: discount offers created for surplus or low-demand items

The important relationships are one owner to many restaurants, one restaurant to many menu items, one customer to many orders, one delivery partner to many assigned orders, and one order to many review/sentiment signals.

## Security Explanation

Passwords are hashed with bcrypt. JWT tokens protect private routes. The backend includes role-based middleware, input validation with Zod, centralized error handling, security headers through Helmet, CORS configuration, and rate limiting. Admin-only actions such as blocking users and approving restaurants are protected separately from restaurant-owner and delivery-partner actions.

## Challenges And Solutions

One challenge is keeping the app demoable without paid services. Stripe is implemented through Checkout Sessions, but a mock fallback is returned if no test key is configured.

Another challenge is AI model availability. The AI service can train from CSV data or use fallback logic so the project still works during interviews.

Real-time tracking is simulated using Socket.IO rooms for users, restaurants, delivery partners, and orders. This shows the architecture without requiring a real map or rider device.

## Why It Is Different From Normal Food Delivery Apps

Normal clone projects usually show restaurant cards, a cart, and basic order creation. FoodFleet AI includes operational dashboards, real-time status changes, delivery location events, admin controls, AI recommendations, forecasting, sentiment analysis, ETA prediction, inventory intelligence, Swagger docs, Docker Compose, and seed data. It is designed to explain full-stack architecture, not just frontend screens.
