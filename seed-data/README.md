# FoodFleet AI Seed Data

The main seed generator lives in `backend/src/seed/seed.js` and creates:

- 10 Pune/Mumbai restaurants
- 90 menu items across Maharashtrian, South Indian, North Indian, Chinese, fast food, desserts, seafood, and healthy categories
- 20 customers
- 10 restaurant owners
- 8 delivery partners
- 200 sample orders
- 100 sample reviews
- Smart surplus discount offers

Run it after MongoDB is available:

```bash
npm --prefix backend run seed
```

Default password for every seeded user:

```text
Password@123
```
