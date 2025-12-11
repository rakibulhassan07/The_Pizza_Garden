# Admin Dashboard Setup Guide

## What Was Created

### 1. **Admin Dashboard Component**
   - Location: `/src/Components/AdminDashboard/AdminDashboard.jsx`
   - Features:
     - Overview tab with statistics
     - Users management tab (view all users)
     - Orders tab (coming soon)
     - Sidebar navigation
     - Responsive design

### 2. **Admin Route Protection**
   - Location: `/src/routes/AdminRoute.jsx`
   - Only allows users with `role: 'admin'` to access protected routes
   - Redirects non-admin users to home page

### 3. **useAdmin Hook**
   - Location: `/src/Hooks/useAdmin.jsx`
   - Checks if the current user has admin privileges
   - Returns `[isAdmin, isAdminLoading]`

### 4. **useUsers Hook**
   - Location: `/src/Hooks/useUsers.jsx`
   - Fetches all users from the database
   - Returns `[users, loading, refetch]`

### 5. **Backend API Endpoint**
   - Added: `GET /users/admin/:email`
   - Checks if a user has admin role
   - Returns `{ admin: true/false }`

## How to Access Admin Dashboard

### For Admin Users:
1. Log in with your Google account
2. Click on your profile picture in the navbar
3. Click "Admin Dashboard" (only visible to admins)
4. Or directly visit: `http://localhost:5173/admin/dashboard`

### For Regular Users:
- The "Admin Dashboard" link will NOT appear in the dropdown
- If they try to access `/admin/dashboard` directly, they'll be redirected to home

## How to Make a User Admin

You need to manually update a user's role in MongoDB:

1. Go to MongoDB Atlas (or your MongoDB interface)
2. Find your database: `thePizzaGardenDB`
3. Go to the `Users` collection
4. Find the user by email
5. Edit the document and change:
   ```json
   {
     "role": "User"  // Change this
   }
   ```
   to:
   ```json
   {
     "role": "admin"  // To this
   }
   ```
6. Save the document

## Dashboard Features

### Overview Tab
- Total Users count
- Admin Users count
- Regular Customers count
- Revenue statistics (coming soon)

### Users Tab
- View all registered users
- See user photos, names, emails
- View user roles (Admin or User)
- See join dates

### Orders Tab
- Coming soon - order management features

## Security
- ✅ Only authenticated users can log in
- ✅ Only admin users can access `/admin/dashboard`
- ✅ Admin status is verified on backend
- ✅ Non-admin users are redirected if they try to access admin routes

## Testing

1. **Create an admin user:**
   - Log in with Google
   - Get your email from the database
   - Change role to 'admin' in MongoDB

2. **Test admin access:**
   - Log out and log back in
   - You should see "Admin Dashboard" in dropdown
   - Click it to access the dashboard

3. **Test non-admin access:**
   - Log in with a different account (non-admin)
   - "Admin Dashboard" should NOT appear
   - Trying to access `/admin/dashboard` redirects to home

## Route: /admin/dashboard
- Protected by AdminRoute
- Only accessible to users with role: 'admin'
- Full dashboard with statistics and user management
