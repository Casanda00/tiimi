# API Documentation

## Base URL
- Development: `http://localhost:3001/api`
- Production: `https://api.tiimi.fi/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## API Endpoints

### Authentication

#### POST `/auth/register`
Register a new user

**Request Body:**
```json
{
  "email": "student@university.fi",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "STUDENT",
  "username": "johndoe",
  "studentId": "12345678",
  "institution": "University of Helsinki"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "student@university.fi",
    "username": "johndoe",
    "role": "STUDENT"
  },
  "accessToken": "jwt_token",
  "refreshToken": "jwt_refresh_token"
}
```

#### POST `/auth/login`
Login user

**Request Body:**
```json
{
  "email": "student@university.fi",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "user": {...},
  "accessToken": "jwt_token",
  "refreshToken": "jwt_refresh_token"
}
```

#### POST `/auth/refresh`
Refresh access token

**Request Body:**
```json
{
  "refreshToken": "jwt_refresh_token"
}
```

#### POST `/auth/logout`
Logout user (invalidate tokens)

---

### Users

#### GET `/users/me`
Get current user profile (Protected)

**Response:**
```json
{
  "id": "uuid",
  "email": "student@university.fi",
  "username": "johndoe",
  "firstName": "John",
  "lastName": "Doe",
  "role": "STUDENT",
  "bio": "Student at University of Helsinki",
  "avatarUrl": "https://...",
  "isVerified": true,
  "rating": 4.8,
  "totalReviews": 15,
  "city": "Helsinki",
  "createdAt": "2025-01-15T10:00:00Z"
}
```

#### PUT `/users/me`
Update current user profile (Protected)

#### GET `/users/:username`
Get user profile by username

#### GET `/users/:id/products`
Get user's product listings

#### GET `/users/:id/posts`
Get user's social posts

---

### Products

#### GET `/products`
List products with filters

**Query Parameters:**
- `search` - Search query
- `category` - Filter by category
- `transactionType` - SELL, BORROW, FREE
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `condition` - NEW, LIKE_NEW, GOOD, FAIR, POOR
- `city` - Filter by city
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)
- `sortBy` - created_at, price, views (default: created_at)
- `order` - asc, desc (default: desc)

**Response:**
```json
{
  "products": [
    {
      "id": "uuid",
      "title": "MacBook Pro 2020",
      "description": "Gently used MacBook Pro...",
      "category": "Electronics",
      "transactionType": "SELL",
      "price": 800.00,
      "condition": "GOOD",
      "images": ["url1", "url2"],
      "location": "Helsinki",
      "status": "AVAILABLE",
      "seller": {
        "id": "uuid",
        "username": "johndoe",
        "avatarUrl": "...",
        "rating": 4.8
      },
      "views": 145,
      "saves": 12,
      "createdAt": "2025-01-20T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

#### POST `/products`
Create a new product listing (Protected)

**Request Body:**
```json
{
  "title": "MacBook Pro 2020",
  "description": "Gently used MacBook Pro...",
  "category": "Electronics",
  "subCategory": "Laptops",
  "transactionType": "SELL",
  "price": 800.00,
  "condition": "GOOD",
  "location": "Helsinki",
  "city": "Helsinki",
  "postalCode": "00100",
  "images": ["base64_or_url"]
}
```

#### GET `/products/:id`
Get product details

#### PUT `/products/:id`
Update product (Protected, Owner only)

#### DELETE `/products/:id`
Delete product (Protected, Owner only)

#### POST `/products/:id/save`
Save/bookmark product (Protected)

#### DELETE `/products/:id/save`
Unsave product (Protected)

---

### Posts (Social Content)

#### GET `/posts`
Get feed posts

**Query Parameters:**
- `type` - following, discover, user
- `userId` - Filter by user ID
- `page` - Page number
- `limit` - Items per page

**Response:**
```json
{
  "posts": [
    {
      "id": "uuid",
      "contentType": "VIDEO",
      "mediaUrl": "https://...",
      "thumbnailUrl": "https://...",
      "caption": "Check out my sustainable finds!",
      "likesCount": 245,
      "commentsCount": 18,
      "sharesCount": 5,
      "viewsCount": 1200,
      "durationSeconds": 45,
      "user": {
        "id": "uuid",
        "username": "johndoe",
        "avatarUrl": "..."
      },
      "isLiked": false,
      "createdAt": "2025-01-22T15:30:00Z"
    }
  ],
  "pagination": {...}
}
```

#### POST `/posts`
Create a new post (Protected)

**Request Body (multipart/form-data):**
```
contentType: VIDEO
media: <file>
caption: "Check out my sustainable finds!"
```

#### GET `/posts/:id`
Get post details

#### DELETE `/posts/:id`
Delete post (Protected, Owner only)

#### POST `/posts/:id/like`
Like a post (Protected)

#### DELETE `/posts/:id/like`
Unlike a post (Protected)

#### POST `/posts/:id/view`
Increment view count

---

### Comments

#### GET `/posts/:postId/comments`
Get comments for a post

#### POST `/posts/:postId/comments`
Add a comment (Protected)

**Request Body:**
```json
{
  "content": "Great find!",
  "parentCommentId": "uuid" // optional for replies
}
```

#### DELETE `/comments/:id`
Delete comment (Protected, Owner only)

#### POST `/comments/:id/like`
Like a comment (Protected)

---

### Transactions

#### GET `/transactions`
Get user's transactions (Protected)

**Query Parameters:**
- `type` - buying, selling
- `status` - PENDING, ACCEPTED, COMPLETED, etc.

#### POST `/transactions`
Create a transaction/offer (Protected)

**Request Body:**
```json
{
  "productId": "uuid",
  "type": "SALE",
  "amount": 750.00,
  "borrowStartDate": "2025-02-01", // if BORROW
  "borrowEndDate": "2025-02-15"
}
```

#### PUT `/transactions/:id/status`
Update transaction status (Protected)

**Request Body:**
```json
{
  "status": "ACCEPTED" // or REJECTED, COMPLETED, CANCELLED
}
```

#### POST `/transactions/:id/review`
Leave a review for a transaction (Protected)

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Great seller, item as described!"
}
```

---

### Messages

#### GET `/conversations`
Get user's conversations (Protected)

**Response:**
```json
{
  "conversations": [
    {
      "id": "uuid",
      "participant": {
        "id": "uuid",
        "username": "janedoe",
        "avatarUrl": "..."
      },
      "product": {
        "id": "uuid",
        "title": "MacBook Pro 2020"
      },
      "lastMessage": {
        "content": "Is it still available?",
        "createdAt": "2025-01-22T16:00:00Z",
        "isRead": false
      },
      "unreadCount": 2
    }
  ]
}
```

#### GET `/conversations/:id/messages`
Get messages in a conversation (Protected)

#### POST `/conversations`
Start a new conversation (Protected)

**Request Body:**
```json
{
  "participantId": "uuid",
  "productId": "uuid",
  "message": "Is this item still available?"
}
```

#### POST `/conversations/:id/messages`
Send a message (Protected)

**Request Body:**
```json
{
  "content": "Yes, it's still available!",
  "messageType": "TEXT",
  "offerAmount": 700.00 // optional for OFFER type
}
```

#### PUT `/messages/:id/read`
Mark message as read (Protected)

---

### Search

#### GET `/search`
Global search across products and posts

**Query Parameters:**
- `q` - Search query
- `type` - products, posts, users
- `filters` - JSON object with additional filters

---

### Categories

#### GET `/categories`
Get all product categories

**Response:**
```json
{
  "categories": [
    {
      "name": "Electronics",
      "subCategories": ["Laptops", "Phones", "Tablets"],
      "count": 145
    },
    {
      "name": "Books",
      "subCategories": ["Textbooks", "Fiction", "Non-fiction"],
      "count": 230
    }
  ]
}
```

---

### Notifications

#### GET `/notifications`
Get user notifications (Protected)

#### PUT `/notifications/:id/read`
Mark notification as read (Protected)

#### PUT `/notifications/read-all`
Mark all notifications as read (Protected)

---

## WebSocket Events

### Connection
```javascript
socket.emit('authenticate', { token: 'jwt_token' });
```

### Chat Events
```javascript
// Join conversation
socket.emit('join_conversation', { conversationId: 'uuid' });

// Send message
socket.emit('send_message', {
  conversationId: 'uuid',
  content: 'Hello!',
  messageType: 'TEXT'
});

// Receive message
socket.on('new_message', (message) => {
  console.log(message);
});

// Typing indicator
socket.emit('typing', { conversationId: 'uuid' });
socket.on('user_typing', ({ userId, conversationId }) => {...});
```

### Notification Events
```javascript
socket.on('new_notification', (notification) => {
  console.log(notification);
});
```

---

## Error Responses

### Standard Error Format
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `422` - Validation Error
- `429` - Too Many Requests
- `500` - Internal Server Error

---

## Rate Limiting

- **Anonymous**: 100 requests per 15 minutes
- **Authenticated**: 1000 requests per 15 minutes
- **Media Upload**: 10 uploads per hour

---

## File Upload Limits

- **Images**: Max 5MB per image, up to 5 images per product
- **Videos**: Max 100MB, max 3 minutes duration
- **Avatars**: Max 2MB

---

## Pagination

All list endpoints support pagination:
- Default: `page=1&limit=20`
- Max limit: 100

Response includes:
```json
{
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8,
    "hasNext": true,
    "hasPrev": false
  }
}
```
