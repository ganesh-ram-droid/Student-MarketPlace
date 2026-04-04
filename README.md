# Student Marketplace (Full Stack)

A full-stack marketplace web app where students can buy/sell items.

## Tech Stack
- Frontend: React (Vite), CSS, Axios, React Router
- Backend: Node.js, Express.js, MySQL, JWT, bcrypt, multer

## Folder Structure
```text
student MarketPlace/
  Backend/
    Config/
      db.js
    Controller/
      authController.js
      productController.js
      orderController.js
      messageController.js
    Middleware/
      authMiddleware.js
      uploadMiddleware.js
    Models/
      userModel.js
      productModel.js
      orderModel.js
      messageModel.js
    Routes/
      authRoutes.js
      productRoutes.js
      orderRoutes.js
      messageRoutes.js
    uploads/
    schema.sql
    server.js
    .env.example
  Frontend/
    src/
      api/client.js
      context/AuthContext.jsx
      components/
      pages/
      App.jsx
      main.jsx
      index.css
    .env.example
```

## Backend Setup
```bash
cd Backend
npm install
cp .env.example .env
# Update .env with DB and JWT values
npm run dev
```

## Frontend Setup
```bash
cd Frontend
npm install
cp .env.example .env
npm run dev
```

## Database
- SQL schema: `Backend/schema.sql`
- Core tables:
  - `users`
  - `products`
  - `orders`
  - `messages` (optional chat)

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected)

### Products
- `GET /api/products` (search, filter, sort, pagination)
- `GET /api/products/:id`
- `GET /api/products/my/listings` (protected)
- `POST /api/products` (protected, multipart image upload)
- `PUT /api/products/:id` (protected, owner only)
- `DELETE /api/products/:id` (protected, owner only)

### Orders (Basic)
- `POST /api/orders/interest` (protected)
- `GET /api/orders/my` (protected)

### Messages (Optional)
- `POST /api/messages` (protected)
- `GET /api/messages?productId=<id>&otherUserId=<id>` (protected)

## Frontend Pages
- Login
- Register
- Home (listing + search/filter/sort/pagination)
- Add Product
- Product Details
- My Listings (edit/delete + interests)

## Security
- Password hashing with `bcryptjs`
- JWT-based auth middleware
- Environment variables via `.env`

## Image Upload
- Local upload using `multer`
- Files served from `/uploads`
