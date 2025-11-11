# QuizBuzz Super Admin Module Documentation

## Overview
This document outlines the architecture, implementation plan, and step-by-step guide for building the QuizBuzz Super Admin Module. We'll proceed feature-by-feature, starting with Admin Login.

---

## Database Decision: Firebase Firestore (MVP Phase)

### Why Firebase for MVP?
- **Fast Setup**: Authentication, database, storage in one platform
- **Real-time**: Live updates for quiz attempts, user activity
- **Scalable**: Handles growth from 100 → 100K users
- **Cloud Functions**: Backend logic for emails, notifications
- **Cost Effective**: Generous free tier for MVP

### Database Comparison

| Feature | Firebase | Supabase | PostgreSQL |
|---------|----------|----------|------------|
| Setup Time | 10 mins | 30 mins | 2-3 hours |
| Auth Built-in | Yes | Yes | No (custom) |
| Real-time | Yes | Yes | No (polling) |
| Hosting | Managed | Managed | Self-host |
| Best For | MVP/Prototype | Mid-scale | Enterprise |

---

## Architecture

### Admin vs User Routes

```
/                    → HomeScreen (Public)
/login               → User Login (Student Login)
/admin/login         → Admin Login (Separate)
/admin/dashboard     → Admin Dashboard
/admin/quizzes       → Quiz Management
/admin/users         → User Management
/admin/payments      → Payment & Billing
/admin/config        → Banners, Notifications, Offers
```

### Folder Structure

```
frontend/src/
├── screens/
│   ├── HomeScreen.tsx
│   ├── LoginScreen.tsx          (User login)
│   ├── QuizScreen.tsx
│   └── admin/                   (Admin Module)
│       ├── AdminLoginScreen.tsx
│       ├── AdminDashboardScreen.tsx
│       ├── QuizManagementScreen.tsx
│       ├── UserManagementScreen.tsx
│       ├── PaymentScreen.tsx
│       └── ConfigScreen.tsx
├── components/
│   ├── Header.tsx
│   ├── Icons.tsx
│   └── admin/
│       ├── QuizEditor.tsx
│       ├── UserTable.tsx
│       └── NotificationPanel.tsx
└── constants/
    └── Colors.ts
```

---

## Firebase Collections Structure

### 1. `users` Collection
```javascript
{
  uid: "firebase_uid_123",
  name: "John Doe",
  email: "john@example.com",
  phone: "+91-9876543210",
  plan: "premium" | "basic" | "free",
  planExpiry: Timestamp,
  testsAttempted: 45,
  createdAt: Timestamp,
  isActive: true,
  lastLogin: Timestamp
}
```

### 2. `quizzes` Collection
```javascript
{
  quizId: "quiz_001",
  category: "JEE" | "NEET" | "CAT" | "Other",
  title: "JEE Advanced Mock Test 2025",
  description: "Full syllabus mock test...",
  duration: 180, // minutes
  totalMarks: 300,
  questions: [
    {
      questionId: "q1",
      text: "What is the value of x?",
      type: "mcq" | "numerical" | "multiselect",
      options: ["A", "B", "C", "D"],
      correctAnswer: "B",
      marks: 4,
      negativeMark: -1,
      subject: "Physics" | "Chemistry" | "Maths"
    }
  ],
  isPublished: true,
  createdBy: "admin_uid",
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### 3. `testAttempts` Collection
```javascript
{
  attemptId: "attempt_001",
  userId: "firebase_uid_123",
  quizId: "quiz_001",
  startTime: Timestamp,
  endTime: Timestamp,
  answers: {
    q1: "B",
    q2: "42",
    q3: ["A", "C"]
  },
  score: 245,
  rank: 342,
  percentile: 98.5,
  isLocked: true,  // Tab-lock security
  tabSwitches: 0,
  suspiciousActivity: false
}
```

### 4. `payments` Collection
```javascript
{
  paymentId: "pay_001",
  userId: "firebase_uid_123",
  amount: 999,
  currency: "INR",
  plan: "premium",
  razorpayOrderId: "order_xyz123",
  razorpayPaymentId: "pay_abc456",
  status: "success" | "pending" | "failed",
  createdAt: Timestamp,
  billingEmail: "john@example.com"
}
```

### 5. `adminConfig` Collection
```javascript
// For Banners
{
  type: "banner",
  configId: "banner_001",
  title: "50% OFF on Premium",
  imageUrl: "https://...",
  link: "/pricing",
  isActive: true,
  createdAt: Timestamp
}

// For Notifications
{
  type: "notification",
  configId: "notif_001",
  message: "New JEE Mock Test Available!",
  targetUsers: "all" | "premium" | "specific_uids[]",
  isActive: true,
  expiresAt: Timestamp
}

// For Offers
{
  type: "offer",
  configId: "offer_001",
  title: "Diwali Offer",
  discount: 50, // percentage
  validFrom: Timestamp,
  validTill: Timestamp,
  isActive: true
}
```

### 6. `systemHealth` Collection (API Health Status)
```javascript
{
  service: "firebase" | "razorpay" | "email",
  status: "healthy" | "degraded" | "down",
  lastChecked: Timestamp,
  responseTime: 125, // ms
  errorRate: 0.02 // 2%
}
```

### 7. `suspiciousActivities` Collection
```javascript
{
  activityId: "sus_001",
  userId: "firebase_uid_123",
  type: "tab_switch" | "multiple_login" | "unusual_pattern",
  quizId: "quiz_001",
  attemptId: "attempt_001",
  details: "Switched tabs 5 times during test",
  severity: "low" | "medium" | "high",
  timestamp: Timestamp,
  isReviewed: false
}
```

---

## 12 Super Admin Tasks - Implementation Map

### Task 1: Admin Login (Hardcoded + Firebase Auth)
**Implementation:**
- Firebase Authentication with email/password
- Hardcoded admin emails stored in Firebase Firestore:
  ```javascript
  // admins collection
  {
    email: "admin@quizbuzz.com",
    role: "superadmin",
    permissions: ["all"]
  }
  ```
- Login flow checks Firebase Auth → then verifies against `admins` collection
- **Files to Create:**
  - `screens/admin/AdminLoginScreen.tsx`
  - Update `App.js` with admin routes

### Task 2: Dynamic Quiz JSON (CRUD)
**Implementation:**
- Firestore `quizzes` collection
- Admin screen with:
  - List all quizzes (published/draft)
  - Create new quiz (JSON editor + form)
  - Edit existing quiz
  - Delete quiz
  - Publish/Unpublish toggle
- **Files to Create:**
  - `screens/admin/QuizManagementScreen.tsx`
  - `components/admin/QuizEditor.tsx`

### Task 3: Database Decision
**Decision:** Firebase Firestore (as documented above)

### Task 4: View All Users
**Implementation:**
- Firestore `users` collection
- Admin screen with:
  - Paginated user table
  - Search by email/name
  - Filter by plan (premium/basic/free)
  - User details view (tests attempted, payment history)
- **Files to Create:**
  - `screens/admin/UserManagementScreen.tsx`
  - `components/admin/UserTable.tsx`

### Task 5: User Billing Notification via Email
**Implementation:**
- Firebase Cloud Functions
- Triggered on:
  - Payment success → "Thank you" email
  - Plan expiry reminder → "Renew now" email
  - Payment failed → "Retry payment" email
- Email service: SendGrid or Firebase Extensions (Email Trigger)
- **Files to Create:**
  - `functions/sendBillingEmail.js` (Cloud Function)

### Task 6: API Health Status
**Implementation:**
- Firestore `systemHealth` collection
- Cloud Function runs every 5 minutes:
  - Ping Firebase, Razorpay, Email service
  - Update health status
- Admin dashboard shows:
  - Green/Yellow/Red status indicators
  - Last check time
  - Response time graph
- **Files to Create:**
  - `functions/checkAPIHealth.js` (Scheduled Cloud Function)
  - Dashboard widget in `AdminDashboardScreen.tsx`

### Task 7: Notifications
**Implementation:**
- Firestore `adminConfig` collection (type: "notification")
- Admin can:
  - Create notification
  - Target: All users | Premium only | Specific users
  - Set expiry date
  - Activate/Deactivate
- User app shows notification banner/modal
- **Files to Create:**
  - Notification panel in `ConfigScreen.tsx`
  - Frontend notification component

### Task 8: Suspicious Activity Alerts
**Implementation:**
- Firestore `suspiciousActivities` collection
- Triggered by:
  - Tab switches during quiz (from frontend)
  - Multiple simultaneous logins
  - Unusual answer patterns (Cloud Function analysis)
- Admin dashboard shows:
  - Real-time alerts
  - Activity log with severity
  - User flagging system
- **Files to Create:**
  - `functions/detectSuspiciousActivity.js`
  - Alert widget in `AdminDashboardScreen.tsx`

### Task 9: Dynamic Offer/Push Notifications
**Implementation:**
- Firestore `adminConfig` collection (type: "offer")
- Admin can:
  - Create limited-time offers
  - Set discount percentage
  - Set validity period
  - Activate/Deactivate
- Frontend shows offer banner
- Push notifications via Firebase Cloud Messaging (FCM)
- **Files to Create:**
  - Offer management in `ConfigScreen.tsx`
  - FCM setup in App.js

### Task 10: Dynamic Upload Banner Images
**Implementation:**
- Firebase Storage for image hosting
- Admin can:
  - Upload images (drag-drop or file picker)
  - Set banner title, link
  - Preview before publish
  - Activate/Deactivate
- Frontend carousel shows active banners
- **Files to Create:**
  - Banner management in `ConfigScreen.tsx`
  - Image upload component

### Task 11: Dynamic Category/Exam Management
**Implementation:**
- Firestore `categories` collection:
  ```javascript
  {
    categoryId: "cat_001",
    name: "JEE",
    displayName: "JEE Main & Advanced",
    icon: "graduation",
    isActive: true,
    exams: [
      {
        examId: "exam_001",
        name: "JEE Main 2025",
        description: "...",
        isActive: true
      }
    ]
  }
  ```
- Admin can:
  - Add/Edit/Delete categories
  - Add/Edit/Delete exams under category
  - Reorder categories
- Frontend quiz selection uses this data
- **Files to Create:**
  - Category management in `ConfigScreen.tsx`

### Task 12: Blog Content Add
**Discussion:**
- Option 1: Use Firebase Firestore for blog posts (similar to quizzes)
- Option 2: Integrate with Headless CMS (Contentful, Strapi)
- Option 3: Use Markdown files + Git-based workflow
- **Decision Pending** - discuss with boss

---

## Step-by-Step Implementation Order

### Phase 1: Foundation (Week 1)
1. **Step 1: Admin Login** ← START HERE
   - Firebase project setup
   - Firebase Authentication integration
   - Create AdminLoginScreen.tsx
   - Hardcoded admin email verification
   - Add admin routes to App.js

2. **Step 2: Admin Dashboard**
   - Create AdminDashboardScreen.tsx
   - Stats overview (total users, quizzes, revenue)
   - Navigation to sub-modules
   - Basic layout with sidebar

### Phase 2: Core Features (Week 2-3)
3. **Step 3: Quiz CRUD**
   - QuizManagementScreen.tsx
   - List, Create, Edit, Delete quizzes
   - JSON editor with validation
   - Publish/Unpublish toggle

4. **Step 4: User Management**
   - UserManagementScreen.tsx
   - User list with pagination
   - User details view
   - Search and filter

### Phase 3: Advanced Features (Week 4-5)
5. **Step 5: Payment & Billing**
   - PaymentScreen.tsx
   - View all transactions
   - Billing email notifications (Cloud Function)

6. **Step 6: System Monitoring**
   - API health status widget
   - Suspicious activity alerts

### Phase 4: Configuration (Week 6)
7. **Step 7: Config Management**
   - ConfigScreen.tsx
   - Banners, Notifications, Offers
   - Category/Exam management

---

## Authentication Flow

### Admin Login Flow
```
1. Admin enters email/password
   ↓
2. Firebase Authentication (signInWithEmailAndPassword)
   ↓
3. On success, check Firestore admins collection
   ↓
4. If email exists in admins → Grant access
   ↓
5. If NOT in admins → Show error "Unauthorized"
   ↓
6. Redirect to /admin/dashboard
```

### Security Rules (Firestore)
```javascript
// Only admins can read/write certain collections
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Admin collections
    match /admins/{adminId} {
      allow read, write: if request.auth != null &&
                           get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.role == 'superadmin';
    }

    match /quizzes/{quizId} {
      allow read: if true;  // All users can read published quizzes
      allow write: if request.auth != null &&
                     get(/databases/$(database)/documents/admins/$(request.auth.uid)).data != null;
    }

    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;  // Users can only update their own data
    }
  }
}
```

---

## Next Steps

### Immediate: Start with Admin Login
1. Set up Firebase project (console.firebase.google.com)
2. Install Firebase packages: `npx expo install firebase`
3. Create `firebase.config.js` with credentials
4. Create `screens/admin/AdminLoginScreen.tsx`
5. Test login flow
6. Add admin routes to App.js

Once login works, we proceed to Step 2 (Admin Dashboard), then Step 3 (Quiz CRUD), and so on.

---

## Color Palette for Admin UI
Use existing brand colors from `Colors.ts`:
- Primary: `#5B47FB` (Purple-Blue)
- Success: `#00E096` (Green)
- Warning: `#FFB800` (Yellow)
- Error: `#FF4757` (Red)
- Background: `#F5F7FA` (Light Gray)
- Text: `#2A3744` (Dark Gray)

---

## Questions to Discuss with Boss
1. **Hardcoded Admin Emails:** Should we use Firestore `admins` collection or environment variables?
2. **Email Service:** SendGrid (paid) vs Firebase Extensions (easier)?
3. **Blog Content (Task 12):** Which approach - Firestore, Headless CMS, or Markdown?
4. **Roles:** Do we need multiple admin roles (superadmin, moderator, viewer)?

---

**Ready to start with Step 1: Admin Login!**
