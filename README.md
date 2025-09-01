# Meatbox - React Native App

A fully responsive React Native food delivery app with modern UI design.

## Features

- **Fully Responsive Design**: Adapts to different screen sizes and orientations
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Bottom Navigation**: Easy navigation between different sections
- **Profile Management**: Complete user profile with editable information
- **Product Details**: Detailed product view with search functionality
- **Shopping Cart**: Add products to cart with quantity management
- **Order Management**: Complete order lifecycle from placement to delivery
- **Real-time Tracking**: Live order tracking with driver location
- **Payment Integration**: Multiple payment methods support

## Backend Development Plan

### 🏗️ Architecture Overview

```
Backend Architecture:
├── API Gateway (Node.js/Express)
├── Authentication Service (JWT)
├── User Management Service
├── Product Catalog Service
├── Order Management Service
├── Payment Service
├── Delivery Service
├── Notification Service
├── Real-time Service (Socket.io)
└── Database Layer (MongoDB/PostgreSQL)
```

### 📋 Core Services Breakdown

#### 1. **Authentication Service**
- **Technology**: Node.js + Express + JWT
- **Features**:
  - User registration/login
  - Social authentication (Google, Facebook)
  - JWT token management
  - Password reset functionality
  - Session management
- **Endpoints**:
  ```
  POST /auth/register
  POST /auth/login
  POST /auth/refresh-token
  POST /auth/forgot-password
  POST /auth/reset-password
  POST /auth/logout
  ```

#### 2. **User Management Service**
- **Technology**: Node.js + Express + MongoDB
- **Features**:
  - User profile CRUD operations
  - Address management
  - Preference settings
  - Order history
  - Favorite items
- **Endpoints**:
  ```
  GET /users/profile
  PUT /users/profile
  GET /users/addresses
  POST /users/addresses
  PUT /users/addresses/:id
  DELETE /users/addresses/:id
  GET /users/orders
  GET /users/favorites
  ```

#### 3. **Product Catalog Service**
- **Technology**: Node.js + Express + MongoDB
- **Features**:
  - Product CRUD operations
  - Category management
  - Search and filtering
  - Inventory management
  - Product ratings and reviews
- **Endpoints**:
  ```
  GET /products
  GET /products/:id
  GET /products/categories
  GET /products/search
  GET /products/bestsellers
  POST /products/:id/reviews
  GET /products/:id/reviews
  ```

#### 4. **Order Management Service**
- **Technology**: Node.js + Express + MongoDB
- **Features**:
  - Order creation and processing
  - Order status tracking
  - Order history
  - Order cancellation
  - Delivery scheduling
- **Endpoints**:
  ```
  POST /orders
  GET /orders/:id
  PUT /orders/:id/status
  GET /orders/user/:userId
  POST /orders/:id/cancel
  PUT /orders/:id/schedule
  ```

#### 5. **Payment Service**
- **Technology**: Node.js + Express + Stripe/Razorpay
- **Features**:
  - Multiple payment methods (UPI, Cards, Net Banking)
  - Payment processing
  - Refund handling
  - Payment history
  - Secure payment gateway integration
- **Endpoints**:
  ```
  POST /payments/create-intent
  POST /payments/confirm
  POST /payments/refund
  GET /payments/history
  GET /payments/methods
  ```

#### 6. **Delivery Service**
- **Technology**: Node.js + Express + MongoDB
- **Features**:
  - Driver assignment
  - Route optimization
  - Delivery tracking
  - ETA calculation
  - Delivery confirmation
- **Endpoints**:
  ```
  POST /delivery/assign
  GET /delivery/:orderId/track
  PUT /delivery/:orderId/status
  GET /delivery/:orderId/eta
  POST /delivery/:orderId/confirm
  ```

#### 7. **Real-time Service (Socket.io)**
- **Technology**: Node.js + Socket.io
- **Features**:
  - Real-time order updates
  - Live driver tracking
  - Chat functionality
  - Push notifications
  - Order status broadcasting
- **Events**:
  ```
  order_status_update
  driver_location_update
  new_message
  order_assigned
  delivery_confirmed
  ```

#### 8. **Notification Service**
- **Technology**: Node.js + Firebase Cloud Messaging
- **Features**:
  - Push notifications
  - Email notifications
  - SMS notifications
  - In-app notifications
  - Notification preferences
- **Endpoints**:
  ```
  POST /notifications/send
  GET /notifications/user/:userId
  PUT /notifications/preferences
  POST /notifications/token
  ```

### 🗄️ Database Design

#### MongoDB Collections

```javascript
// Users Collection
{
  _id: ObjectId,
  email: String,
  phone: String,
  name: String,
  profileImage: String,
  addresses: [{
    id: String,
    type: String,
    address: String,
    city: String,
    state: String,
    pincode: String,
    isDefault: Boolean
  }],
  preferences: {
    notifications: Boolean,
    emailUpdates: Boolean,
    language: String
  },
  createdAt: Date,
  updatedAt: Date
}

// Products Collection
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  originalPrice: Number,
  category: String,
  image: String,
  images: [String],
  quantity: String,
  rating: Number,
  reviews: [{
    userId: ObjectId,
    rating: Number,
    comment: String,
    date: Date
  }],
  discount: String,
  isAvailable: Boolean,
  isBestSeller: Boolean,
  createdAt: Date,
  updatedAt: Date
}

// Orders Collection
{
  _id: ObjectId,
  orderId: String,
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    total: Number
  }],
  totalAmount: Number,
  deliveryAddress: {
    address: String,
    city: String,
    state: String,
    pincode: String
  },
  paymentMethod: String,
  paymentStatus: String,
  orderStatus: String,
  driverId: ObjectId,
  estimatedDelivery: Date,
  actualDelivery: Date,
  createdAt: Date,
  updatedAt: Date
}

// Drivers Collection
{
  _id: ObjectId,
  name: String,
  phone: String,
  email: String,
  vehicleNumber: String,
  currentLocation: {
    latitude: Number,
    longitude: Number
  },
  isAvailable: Boolean,
  rating: Number,
  activeOrders: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### 🔧 Technology Stack

#### Backend Technologies
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Primary) + Redis (Caching)
- **Authentication**: JWT + bcrypt
- **Real-time**: Socket.io
- **Payment**: Stripe/Razorpay
- **Notifications**: Firebase Cloud Messaging
- **File Storage**: AWS S3/Cloudinary
- **Email**: Nodemailer
- **SMS**: Twilio

#### Development Tools
- **API Documentation**: Swagger/OpenAPI
- **Testing**: Jest + Supertest
- **Code Quality**: ESLint + Prettier
- **Process Management**: PM2
- **Monitoring**: Winston (Logging)
- **Validation**: Joi/Yup

### 🚀 Development Phases

#### Phase 1: Foundation (Week 1-2)
- [ ] Set up project structure
- [ ] Configure database connections
- [ ] Implement authentication service
- [ ] Create basic user management
- [ ] Set up API documentation

#### Phase 2: Core Features (Week 3-4)
- [ ] Product catalog service
- [ ] Order management service
- [ ] Basic payment integration
- [ ] User profile management
- [ ] Address management

#### Phase 3: Advanced Features (Week 5-6)
- [ ] Real-time tracking service
- [ ] Delivery management
- [ ] Advanced payment features
- [ ] Notification service
- [ ] Search and filtering

#### Phase 4: Integration & Testing (Week 7-8)
- [ ] Frontend-backend integration
- [ ] Real-time features testing
- [ ] Payment flow testing
- [ ] Performance optimization
- [ ] Security testing

### 🔒 Security Considerations

#### Authentication & Authorization
- JWT token expiration and refresh
- Role-based access control
- API rate limiting
- Input validation and sanitization
- CORS configuration

#### Data Protection
- Password hashing with bcrypt
- Sensitive data encryption
- Secure payment processing
- GDPR compliance
- Data backup strategies

#### API Security
- HTTPS enforcement
- Request validation
- SQL injection prevention
- XSS protection
- CSRF protection

### 📊 Performance Optimization

#### Database Optimization
- Indexing strategies
- Query optimization
- Connection pooling
- Caching with Redis
- Database sharding (if needed)

#### API Optimization
- Response compression
- Pagination
- Caching headers
- CDN integration
- Load balancing

#### Real-time Optimization
- Socket connection pooling
- Event filtering
- Message queuing
- Scalable architecture

### 🧪 Testing Strategy

#### Unit Testing
- Service layer testing
- Utility function testing
- Database operation testing
- Authentication testing

#### Integration Testing
- API endpoint testing
- Database integration testing
- Payment flow testing
- Real-time feature testing

#### End-to-End Testing
- Complete user journey testing
- Cross-platform testing
- Performance testing
- Security testing

### 📈 Monitoring & Analytics

#### Application Monitoring
- Error tracking and logging
- Performance metrics
- API response times
- Database query performance

#### Business Analytics
- User behavior tracking
- Order analytics
- Revenue tracking
- Popular products analysis

#### Real-time Monitoring
- Active users tracking
- Order status monitoring
- Driver location tracking
- System health monitoring

### 🚀 Deployment Strategy

#### Development Environment
- Local development setup
- Docker containerization
- Environment configuration
- Hot reloading

#### Staging Environment
- Automated testing
- Performance testing
- Security scanning
- User acceptance testing

#### Production Environment
- Load balancer setup
- Database clustering
- CDN configuration
- Monitoring and alerting

### 📱 Mobile App Integration

#### API Integration Points
- Authentication endpoints
- Product catalog APIs
- Order management APIs
- Real-time socket connections
- Payment gateway integration

#### Data Synchronization
- Offline data handling
- Conflict resolution
- Background sync
- Push notification handling

#### Performance Considerations
- API response optimization
- Image caching
- Data compression
- Battery optimization

## Responsive Design Implementation

### Screen Size Breakpoints

The app uses the following breakpoints for responsive design:

- **Small Screen**: < 375px (iPhone SE, small Android devices)
- **Medium Screen**: 375px - 413px (iPhone 11, 12, 13, most Android phones)
- **Large Screen**: 414px - 767px (iPhone 11 Pro Max, 12 Pro Max, 13 Pro Max)
- **Extra Large Screen**: ≥ 768px (Tablets, large devices)

### Responsive Utilities

The app includes a comprehensive responsive utility system in `utils/ResponsiveUtils.js`:

```javascript
import ResponsiveUtils from '../utils/ResponsiveUtils';

// Get responsive sizes
const size = ResponsiveUtils.getResponsiveSize(16, 18, 20, 24);

// Get responsive padding
const padding = ResponsiveUtils.getResponsivePadding();

// Get responsive font sizes
const fontSize = ResponsiveUtils.getResponsiveFontSize(14, 16, 18, 20);

// Check device type
const isTablet = ResponsiveUtils.isTablet;
const isPhone = ResponsiveUtils.isPhone;
```

### Responsive Features

1. **Adaptive Typography**: Font sizes scale appropriately for different screen sizes
2. **Flexible Layouts**: Components adjust spacing and sizing based on screen dimensions
3. **Touch-Friendly**: Buttons and interactive elements maintain appropriate touch targets
4. **Orientation Support**: Layouts adapt to portrait and landscape orientations

## Screen Features

### Profile Screen
- **Header**: Back button, title, and notification bell
- **Profile Picture**: Circular avatar with edit button overlay
- **Personal Information**: Name, address, and gender
- **Contact Information**: Phone number and email
- **Action Buttons**: Logout link and Edit button
- **Responsive Design**: All elements scale appropriately

### Cart Screen
- **Search Bar**: Prominent search functionality with clear button
- **Product Image Carousel**: Large product image with pagination dots
- **Product Information**: Name, quantity, rating, and price
- **High Demand Tag**: Special tag for popular products
- **Product Description**: Detailed product information
- **Add to Cart Button**: Prominent call-to-action button
- **Responsive Design**: Adapts to all screen sizes

## Project Structure

```
Meatbox/
├── components/          # Reusable UI components
├── constants/          # App constants and colors
├── navigation/         # Navigation configuration
│   ├── AppNavigator.js    # Main tab navigation
│   └── ProductStack.js    # Product-related screens
├── screens/           # App screens
│   ├── HomeScreen.js
│   ├── CategoryScreen.js
│   ├── CartScreen.js
│   └── ProfileScreen.js
├── utils/             # Utility functions
│   └── ResponsiveUtils.js  # Responsive design utilities
└── assets/            # Images and static assets
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the app:
   ```bash
   npx react-native run-android
   # or
   npx react-native run-ios
   ```

## Navigation Structure

The app uses a combination of tab navigation and stack navigation:

- **Tab Navigator**: Main navigation between Home, Category, Cart, Orders, and Profile
- **Stack Navigator**: Handles category-related screens

## Responsive Design Best Practices

1. **Use ResponsiveUtils**: Always use the responsive utility functions for sizing
2. **Test on Multiple Devices**: Test on different screen sizes and orientations
3. **Maintain Touch Targets**: Ensure buttons are at least 44px in height
4. **Flexible Layouts**: Use flex properties for adaptable layouts
5. **Scalable Typography**: Use responsive font sizes for readability

## Color Scheme

The app uses a consistent color palette defined in `constants/Colors.js`:

- **Primary**: Red (#E53935) - Main brand color
- **Background**: White (#FFFFFF) - Clean background
- **Text**: Black (#000000) - Primary text
- **Text Secondary**: Gray (#666666) - Secondary text
- **Border**: Light Gray (#E0E0E0) - Subtle borders

## Contributing

When adding new screens or components:

1. Import and use `ResponsiveUtils` for all sizing
2. Test on multiple device sizes
3. Follow the existing design patterns
4. Ensure accessibility standards are met

## License

This project is licensed under the MIT License. 