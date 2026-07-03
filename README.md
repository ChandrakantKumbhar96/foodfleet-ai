# FoodFleet AI

FoodFleet AI is a production-style full-stack project for CDAC placement interviews: an intelligent multi-vendor food delivery and restaurant management system with customer ordering, restaurant operations, delivery partner tracking, admin control, analytics, real-time updates, and AI/ML services.

![FoodFleet AI dashboard concept](docs/assets/foodfleet-ai-dashboard-concept.png)

## Why This Project Is Unique

Most food-delivery clones stop at restaurant listings and carts. FoodFleet AI adds the operational layer interviewers care about:

- Four role-specific dashboards: customer, restaurant owner, delivery partner, admin
- AI recommendations, chatbot-style food search, demand forecasting, review sentiment, ETA prediction, and inventory alerts
- Real-time Socket.IO order and rider-location events
- Stripe Checkout Sessions in test mode with a safe mock fallback when no test key is configured
- Docker Compose for frontend, backend, AI service, and MongoDB
- Swagger/OpenAPI docs and focused backend/AI tests

## Architecture

```text
React + Vite + Tailwind + Zustand
        |
        | Axios + Socket.IO client
        v
Node.js + Express REST API + Socket.IO + JWT + RBAC + Swagger
        |                         |
        | Mongoose                | HTTP AI proxy
        v                         v
MongoDB                    Python FastAPI + Scikit-Learn/Pandas/NumPy
        |
        v
Seeded restaurants, menu, orders, users, reviews, offers
```

## Features By Role

Customer:

- Register/login with JWT
- Browse restaurants and food items
- Search by cuisine, price, rating, veg/non-veg, spice level
- Cart, checkout, Stripe test payment, order history
- Real-time order tracking and rider location
- AI food recommendations and chatbot search
- Review and rating submission with sentiment analysis

Restaurant owner:

- Restaurant profile and menu management
- Live order accept/status workflow
- Sales dashboard
- Demand forecasting dashboard
- Review sentiment dashboard
- Smart inventory alerts
- Discount offer model for low-demand/surplus items

Delivery partner:

- Assigned orders
- Status updates
- Simulated live location via Socket.IO
- Completed deliveries and earnings summary

Admin:

- Manage users and restaurants
- Approve/reject restaurants
- View all orders and platform revenue analytics
- Top restaurants, top dishes, status mix, reviews/complaints visibility
- Block/unblock users

## AI/ML Services

The FastAPI service exposes:

- `POST /recommendations/{customer_id}`: content-based plus order-history recommendation scoring
- `POST /forecast/demand`: RandomForestRegressor demand forecast with heuristic fallback
- `POST /nlp/analyze-review`: sentiment and aspect classification
- `POST /eta/predict`: ETA prediction using distance, preparation, traffic, rider availability
- `GET /inventory/alerts/{restaurant_id}`: forecast-driven stock and offer alerts

Model files are loaded from `ai-service/models`. If a model is missing, the service trains from `ai-service/data/order_history.csv` or uses a beginner-explainable fallback.

## API Groups

- `/api/auth`: register, login, current user
- `/api/restaurants`: listing, profile CRUD, approval
- `/api/menu`: menu search and CRUD
- `/api/orders`: place order, list orders, status updates, delivery assignment, tracking
- `/api/payments/create-checkout-session`: Stripe Checkout Session
- `/api/reviews`: reviews and sentiment enrichment
- `/api/users`: admin user management
- `/api/analytics`: admin and restaurant analytics
- `/api/ai`: AI proxy endpoints
- `/api/docs`: Swagger UI

## Database Collections

- `users`
- `restaurants`
- `menuitems`
- `orders`
- `reviews`
- `offers`

Useful indexes are included for roles, order status, restaurant ownership, menu search, price/rating filters, and analytics queries.

## Run With Docker

```bash
cp .env.example .env
docker compose up --build
```

Open:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api/health`
- Swagger: `http://localhost:5000/api/docs`
- AI service: `http://localhost:8000/health`

Seed MongoDB after containers are running:

```bash
docker compose exec backend npm run seed
```

Stop:

```bash
docker compose down
```

## Local Development

```bash
npm --prefix backend install
npm --prefix frontend install
pip install -r ai-service/requirements.txt

npm --prefix backend run dev
npm --prefix frontend run dev
uvicorn app.main:app --app-dir ai-service --reload --port 8000
```

## Tests

```bash
npm --prefix backend test
pytest ai-service/tests
```

## Sample Credentials

Every seeded account uses:

```text
Password@123
```

Default users:

```text
Admin:              admin@foodfleet.test
Customer:           aarav.joshi.customer@foodfleet.test
Restaurant Owner:   owner1@foodfleet.test
Delivery Partner:   sameer.shinde.rider@foodfleet.test
```

## Stripe Test Mode

Set `STRIPE_SECRET_KEY` in `.env` to a Stripe test secret key. The backend uses Checkout Sessions. If the key is left as `sk_test_change_me`, the backend returns a mock checkout URL so interviews and local demos do not get blocked.

## Interview Explanation

See [docs/interview-explanation.md](docs/interview-explanation.md).

For a longer viva-style explanation with common interview questions and answers, see [docs/project-explanation-and-interview-qa.md](docs/project-explanation-and-interview-qa.md).

## Future Scope

- Merchant settlement and Stripe Connect
- Real map provider integration
- Production image uploads to S3-compatible storage
- Advanced recommendation training pipeline
- Redis-backed queues for dispatch and notifications
- CI/CD with container scanning and staged deployments
