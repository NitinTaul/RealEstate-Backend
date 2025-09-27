# 🏠 Real Estate Backend API

A mini backend service (Node.js + Express + MongoDB) that supports property listing, search (with simple semantic simulation), recommendations, pagination, and full CRUD.

---

# How to run locally

1. **Clone & install**

```bash
git clone https://github.com/NitinTaul/RealEstate-Backend.git
cd realestate-backend
npm install
```

2. **Create `.env`** in project root:

```env
PORT=5000
MONGO_URI=mongodb+srv://nitin8097270813_db_user:8X0UWEgkG3aum106@cluster0.je9sixj.mongodb.net/realestateDB?retryWrites=true&w=majority&appName=Cluster0
```

3. **(Optional) Seed sample data** (if you have a seed script `seed/seed.js`):

```bash
node seed/seed.js
```

4. **Run server (dev)**

```bash
npm run dev   # uses nodemon
# or
node server.js
```

Server will run on `http://localhost:5000` (or `PORT` from `.env`).

---

# API Endpoints (examples you can test in Thunder Client / Postman / curl)

> Base local URL: `http://localhost:5000`
> Deployed base URL (example): `https://realestate-backend-kq3j.onrender.com`

---

### 1) Get all properties (with pagination)

```
GET /properties?page=1&limit=20
```

* Query params:

  * `page` (default: 1)
  * `limit` (default: 20)

**curl**

```bash
curl "http://localhost:5000/properties?page=1&limit=20"
```

**Sample response**

```json
{
  "success": true,
  "total": 20,
  "page": 1,
  "pages": 1,
  "properties": [ { "_id": "...", "title": "...", "location": "...", "price": 9500000, "bhk": 3, "type": "Apartment", "description": "..." }, ... ]
}
```

---

### 2) Get single property by ID

```
GET /properties/:id
```

**curl**

```bash
curl "http://localhost:5000/properties/68d77bb68e875e1709953d89"
```

**Sample response**

```json
{
  "success": true,
  "property": { "_id":"68d77...", "title":"2BHK Flat", "location":"Gurgaon", "price":50000, "bhk":2, ... }
}
```

---

### 3) Create a property (POST)

```
POST /properties
Content-Type: application/json
```

**Body example**

```json
{
  "title": "3 BHK New Listing",
  "location": "Pune",
  "price": 6000000,
  "bhk": 3,
  "type": "Apartment",
  "description": "Near IT park"
}
```

**curl**

```bash
curl -X POST "http://localhost:5000/properties" -H "Content-Type: application/json" -d '{"title":"3 BHK","location":"Pune","price":6000000,"bhk":3,"type":"Apartment"}'
```

**Sample response**

```json
{
  "success": true,
  "property": { "_id": "...", "title": "3 BHK New Listing", ... }
}
```

---

### 4) Update property (PUT)

```
PUT /properties/:id
Content-Type: application/json
```

**Body example**

```json
{ "price": 6500000, "description": "Price updated" }
```

**curl**

```bash
curl -X PUT "http://localhost:5000/properties/68d77bb68e875e1709953d89" -H "Content-Type: application/json" -d '{"price":6500000}'
```

**Sample response**

```json
{ "success": true, "property": { "_id":"...", "price":6500000, ... } }
```

---

### 5) Delete property (DELETE)

```
DELETE /properties/:id
```

**curl**

```bash
curl -X DELETE "http://localhost:5000/properties/68d77bb68e875e1709953d89"
```

**Sample response**

```json
{ "success": true, "message": "Property deleted successfully" }
```

---

### 6) Search (hybrid / semantic simulation)

```
GET /properties/search/query?query=flat in Cyberhub
GET /properties/search/query?query=studio
GET /properties/search/query?bhk=2&location=Gurgaon
```

* `query` — free text (keywords + place)
* `bhk` — number
* `location` — text

**Notes**

* The service uses case-insensitive regex and a small semantic map (example: `Cyberhub` → `Gurgaon`) so queries like `"flat in Cyberhub"` can return Gurgaon properties.
* Stop words like `in`, `near` are ignored in keyword matching.

**curl**

```bash
curl "http://localhost:5000/properties/search/query?query=flat%20in%20Cyberhub"
```

**Sample response**

```json
{ "success": true, "count": 3, "properties": [ {...}, {...} ] }
```

> If you prefer a simpler route, you can change the route to `GET /properties/search` in `routes/propertyRoutes.js`.

---

### 7) Recommendations (problem-statement endpoint)

**Problem statement endpoint:**

```
GET /recommendations/:id
```

**Behavior (as requested):** return up to 3 properties similar by `location` + `bhk` for the property identified by `:id`.

**Important routing note**

* If your code mounts routes with `app.use('/properties', propertyRoutes)`, then the actual URL will be:

  * `GET /properties/recommendations/:id`
* If you want the exact problem-statement endpoint `GET /recommendations/:id`, mount routes at root or add a dedicated route in `server.js`.

**curl (example when mounted at root)**

```bash
curl "http://localhost:5000/recommendations/68d77bb68e875e1709953d89"
```

**Sample response**

```json
{ "success": true, "count": 3, "recommendations": [ {...}, {...}, {...} ] }
```

---

🏗️ Design Decisions (Scalability & Microservice Structure)
🧱 Layered Architecture

Structure:
routes → controllers → services → models

Keeps business logic (services) separate from HTTP logic (controllers) for maintainability and easier scaling.

Each layer has a single responsibility, making the codebase cleaner and easier to debug.

💡 Why Services?

Each service function encapsulates database queries and domain logic.

When scaling, each service (e.g., search-service, recommendation-service) can be extracted into its own microservice with minimal refactoring.

🔍 Search

Current: Uses simple regex search and a lightweight semantic check (fast & easy).

Upgrade path: Replace with full-text indexing, Elasticsearch, or vector embeddings for advanced semantic search.

🧠 Recommendations

Current: Finds similar properties based on location and BHK to keep responses lightweight and low latency.

Upgrade path: Improve similarity logic using price range, amenities, or a dedicated recommendation microservice with precomputed vectors.

📄 Pagination

Implemented at the database query level (skip + limit) to prevent loading and transferring the entire dataset at once.

Ensures faster response times and scalable API performance.

⚙️ Caching & Performance

Easy to add a Redis cache for frequently accessed endpoints like search and recommendations.

Add indexes on commonly queried fields (location, bhk, etc.) for improved query performance.

🚀 Deployment & CI/CD

Containerize each service using Docker.

Deploy independently using Google Cloud Run, AWS ECS, or Kubernetes for horizontal scaling.

Add CI/CD pipelines (e.g., GitHub Actions) to automate testing and deployment.
---

# Deployment

* Live example (provided):
  **[https://realestate-backend-kq3j.onrender.com/](https://realestate-backend-kq3j.onrender.com/)**


---

# Tech stack

* Node.js, Express
* MongoDB (Atlas) + Mongoose
* Nodemon, dotenv, cors
* (Optional) Redis for caching, Elasticsearch or vector DB for advanced search

---

# Useful tips & troubleshooting

* If `GET /properties` returns only 10 results, check `limit` query param; default in this project is `20` (changeable in `services/propertyService.js`).
* If `404` on `/properties/search/query`, ensure that `router.get('/search/query', ...)` is placed **before** `router.get('/:id', ...)` in `routes/propertyRoutes.js` (order matters).
* If `OverwriteModelError`, update model export to:

  ```js
  const Property = mongoose.models.Property || mongoose.model('Property', propertySchema);
  ```
* Ensure `.env` exists and `MONGO_URI` is correct.

---

# Author

**Nitin Taul** — Backend Developer
Email: [nitin.taul95@gmail.com](mailto:nitin8097270813@gmail.com)

---
