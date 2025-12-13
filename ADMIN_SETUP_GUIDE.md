# Admin Setup Guide - The Pizza Garden

## 🎯 How to Set Multiple Admins

Your system already supports multiple administrators! Here are the methods to add admins:

---

## Method 1: Create Your First Admin (Recommended for Initial Setup)

### Step 1: Login to the Website
1. Go to the "About Us" page on your website
2. Click the "Admin Login" button
3. Sign in with your Google account
4. You will be denied access (this is normal - you're not admin yet)

### Step 2: Make Yourself Admin Using API

You need to call the backend API to promote your account. You can use:

**Option A: Using Postman/Thunder Client**
```
POST http://localhost:5000/users/make-first-admin
Content-Type: application/json

{
  "email": "youremail@gmail.com"
}
```

**Option B: Using curl in Terminal**
```bash
curl -X POST http://localhost:5000/users/make-first-admin \
  -H "Content-Type: application/json" \
  -d '{"email":"youremail@gmail.com"}'
```

**Option C: Using Browser Console**
```javascript
fetch('http://localhost:5000/users/make-first-admin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'youremail@gmail.com' })
})
.then(res => res.json())
.then(data => console.log(data))
```

### Step 3: Login Again
1. Go back to the "About Us" page
2. Click "Admin Login"
3. Sign in with the same Google account
4. You'll now have admin access! 🎉

---

## Method 2: Add More Admins From Admin Dashboard

Once you have the first admin account:

1. **Login as Admin**
2. **Go to Admin Dashboard** (click your profile → Admin Dashboard)
3. **Navigate to Users Section**
4. **Find the user you want to make admin**
5. **Click "Make Admin" button**

The system already has these endpoints in place:
- `PATCH /users/admin/:id` - Promote user to admin
- `PATCH /users/remove-admin/:id` - Remove admin role

---

## Method 3: Direct Database Update (Advanced)

If you have access to MongoDB Compass or MongoDB Shell:

### Using MongoDB Compass:
1. Connect to your database
2. Go to `thePizzaGardenDB` database
3. Open `Users` collection
4. Find the user by email
5. Edit the document and change `role` to `"admin"`

### Using MongoDB Shell:
```javascript
use thePizzaGardenDB

// Make a user admin
db.Users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin", updatedAt: new Date() } }
)

// Verify the change
db.Users.findOne({ email: "admin@example.com" })
```

---

## Method 4: Modify User on First Login (Development)

For development purposes, you can temporarily modify the login to auto-assign admin role:

In `src/Components/Login/Login.jsx`, temporarily add this after successful login:

```javascript
// TEMPORARY: Auto-assign admin role for development
const userInfo = {
  name: result.user?.displayName,
  email: result.user?.email,
  photo: result.user?.photoURL,
  role: 'admin'  // ← Add this line temporarily
}

axiosPublic.post('/users', userInfo)
```

⚠️ **Remember to remove this after creating your admin account!**

---

## 📋 Current Admin Users

To check who is currently an admin, you can:

### Option 1: Use Admin Dashboard
- Login as admin
- Go to Users section
- Filter by role: "admin"

### Option 2: Query Database Directly
```javascript
// In MongoDB Shell
db.Users.find({ role: "admin" })
```

### Option 3: Call API (requires admin authentication)
```
GET http://localhost:5000/users
Header: email: youradminemail@gmail.com
```

---

## 🔒 Security Notes

1. **First Admin Endpoint is One-Time Use**: The `/users/make-first-admin` endpoint only works if NO admin exists in the database. This prevents unauthorized admin creation.

2. **Subsequent Admins Must Be Added By Existing Admin**: After the first admin is created, only that admin (or other admins) can promote other users.

3. **Admin Check on Login**: The login system verifies admin status before allowing access.

4. **Production Deployment**: For production, you may want to disable or remove the `/users/make-first-admin` endpoint after creating your first admin.

---

## 🎯 Recommended Workflow

**For First Time Setup:**
1. Deploy your application
2. Visit the website and login once with your Google account (you'll be denied - that's OK)
3. Use Method 1 to call the `/users/make-first-admin` endpoint
4. Login again - now you're an admin!
5. Use the Admin Dashboard to add more admins

**For Adding More Admins:**
1. Have the new admin login to the website once (they'll see access denied)
2. You (as existing admin) go to Admin Dashboard → Users
3. Find their account and click "Make Admin"
4. They can now login successfully

---

## ❓ Troubleshooting

**Q: I get "Access Denied" when logging in**
- Make sure your email in the database has `role: "admin"`
- Check the backend logs for any errors
- Verify you're using the same email that was set as admin

**Q: The `/users/make-first-admin` endpoint says admin already exists**
- This is expected if you already have an admin
- Login with the existing admin account
- Or use the admin dashboard to add more admins

**Q: How do I remove someone's admin access?**
- Login as admin → Admin Dashboard → Users
- Find the user and click "Remove Admin"
- Or use: `PATCH /users/remove-admin/:id`

---

## 📱 Quick Reference

### API Endpoints for Admin Management

| Endpoint | Method | Purpose | Auth Required |
|----------|--------|---------|---------------|
| `/users/make-first-admin` | POST | Create first admin (one-time) | No |
| `/users/admin/:email` | GET | Check if user is admin | No |
| `/users/admin/:id` | PATCH | Promote user to admin | Admin only |
| `/users/remove-admin/:id` | PATCH | Remove admin role | Admin only |
| `/users` | GET | List all users | Admin only |

---

## 🚀 Next Steps

After setting up admins:
1. Test the admin login flow
2. Verify admin dashboard access
3. Add at least one backup admin account
4. Document your admin emails for your records
5. Consider disabling the `/users/make-first-admin` endpoint in production

---

**Need help?** Check the backend logs or MongoDB database to troubleshoot any issues.
