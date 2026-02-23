const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();
const port = process.env.PORT || 5000;

//middleware
app.use(cors());
app.use(express.json());


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.lf0gvrt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    
    // Database and Collection
    const database = client.db("thePizzaGardenDB");
    const menuCollection = database.collection("menu");
    const ordersCollection = database.collection("orders");
    const hotDealsCollection = database.collection("HotDeals");
    const usersCollection = database.collection("Users");
    const reviewsCollection = database.collection("reviews");

    // Middleware to verify admin
    const verifyAdmin = async (req, res, next) => {
      const email = req.query.email || req.headers.email;
      if (!email) {
        return res.status(401).send({ message: 'Unauthorized access - no email provided' });
      }
      
      const user = await usersCollection.findOne({ email: email });
      if (!user || user.role !== 'admin') {
        return res.status(403).send({ message: 'Forbidden access - admin only' });
      }
      
      next();
    };

    // Menu API endpoints
    
    // Get all menu items
    app.get('/menu', async (req, res) => {
      try {
        const result = await menuCollection.find().toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: 'Error fetching menu data', error });
      }
    });

    // Add new menu item (admin only)
    app.post('/menu', verifyAdmin, async (req, res) => {
      try {
        const menuItemData = req.body;
        const menuItem = {
          ...menuItemData,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        
        const result = await menuCollection.insertOne(menuItem);
        res.status(201).send({ 
          success: true, 
          message: 'Menu item added successfully!',
          menuItemId: result.insertedId
        });
      } catch (error) {
        res.status(500).send({ 
          success: false, 
          message: 'Error adding menu item', 
          error: error.message 
        });
      }
    });

    // Update menu item (admin only)
    app.patch('/menu/:id', verifyAdmin, async (req, res) => {
      try {
        const id = req.params.id;
        const updateData = req.body;
        
        const filter = { _id: new ObjectId(id) };
        const updateDoc = {
          $set: {
            ...updateData,
            updatedAt: new Date()
          }
        };
        
        const result = await menuCollection.updateOne(filter, updateDoc);
        
        if (result.modifiedCount > 0) {
          res.send({ 
            success: true, 
            message: 'Menu item updated successfully' 
          });
        } else {
          res.status(404).send({ 
            success: false, 
            message: 'Menu item not found' 
          });
        }
      } catch (error) {
        res.status(500).send({ 
          success: false,
          message: 'Error updating menu item', 
          error: error.message 
        });
      }
    });

    // Delete menu item (admin only)
    app.delete('/menu/:id', verifyAdmin, async (req, res) => {
      try {
        const id = req.params.id;
        const filter = { _id: new ObjectId(id) };
        
        const result = await menuCollection.deleteOne(filter);
        
        if (result.deletedCount > 0) {
          res.send({ 
            success: true, 
            message: 'Menu item deleted successfully' 
          });
        } else {
          res.status(404).send({ 
            success: false, 
            message: 'Menu item not found' 
          });
        }
      } catch (error) {
        res.status(500).send({ 
          success: false,
          message: 'Error deleting menu item', 
          error: error.message 
        });
      }
    });

    // Hot Deals API endpoint
    app.get('/hot-deals', async (req, res) => {
      try {
        const result = await hotDealsCollection.find().toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: 'Error fetching hot deals data', error });
      }
    });

    // Users API endpoint - Create or update user
    app.post('/users', async (req, res) => {
      try {
        const user = req.body;
        
        // Check if user already exists by email
        const existingUser = await usersCollection.findOne({ email: user.email });
        
        if (existingUser) {
          // User exists, update their name and photo if they've changed (from Google login)
          const updateDoc = {
            $set: {
              name: user.name,
              photo: user.photo,
              updatedAt: new Date()
            }
          };
          
          await usersCollection.updateOne({ email: user.email }, updateDoc);
          
          // Return updated user with existing role preserved
          const updatedUser = await usersCollection.findOne({ email: user.email });
          
          res.send({ 
            message: 'User information updated',
            insertedId: null,
            user: updatedUser 
          });
        } else {
          // New user, insert into database with default role
          const newUser = {
            ...user,
            role: user.role || 'Customer',
            createdAt: new Date(),
            updatedAt: new Date()
          };
          
          const result = await usersCollection.insertOne(newUser);
          res.status(201).send({ 
            message: 'User created successfully',
            insertedId: result.insertedId,
            user: newUser
          });
        }
      } catch (error) {
        res.status(500).send({ 
          message: 'Error saving user data', 
          error: error.message 
        });
      }
    });

    // Get all users (admin only)
    app.get('/users', verifyAdmin, async (req, res) => {
      try {
        const result = await usersCollection.find().toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: 'Error fetching users', error });
      }
    });

    // Get user by email
    app.get('/users/:email', async (req, res) => {
      try {
        const email = req.params.email;
        const user = await usersCollection.findOne({ email: email });
        
        if (user) {
          res.send(user);
        } else {
          res.status(404).send({ message: 'User not found' });
        }
      } catch (error) {
        res.status(500).send({ message: 'Error fetching user', error });
      }
    });

    // Check if user is admin
    app.get('/users/admin/:email', async (req, res) => {
      try {
        const email = req.params.email;
        const user = await usersCollection.findOne({ email: email });
        
        if (user) {
          const admin = user.role === 'admin';
          res.send({ admin });
        } else {
          res.send({ admin: false });
        }
      } catch (error) {
        res.status(500).send({ message: 'Error checking admin status', error });
      }
    });

    // Make first admin - SPECIAL ENDPOINT (Use only once to create first admin)
    // To use: POST to /users/make-first-admin with { email: "youremail@example.com" }
    app.post('/users/make-first-admin', async (req, res) => {
      try {
        const { email } = req.body;
        
        if (!email) {
          return res.status(400).send({ message: 'Email is required' });
        }

        // Check if any admin exists
        const existingAdmin = await usersCollection.findOne({ role: 'admin' });
        
        if (existingAdmin) {
          return res.status(403).send({ 
            message: 'An admin already exists. Use the admin dashboard to add more admins.' 
          });
        }

        // Find the user by email
        const user = await usersCollection.findOne({ email: email });
        
        if (!user) {
          return res.status(404).send({ 
            message: 'User not found. Please login to the website first to create your account.' 
          });
        }

        // Make this user an admin
        const result = await usersCollection.updateOne(
          { email: email },
          { 
            $set: { 
              role: 'admin',
              updatedAt: new Date()
            } 
          }
        );

        if (result.modifiedCount > 0) {
          res.send({ 
            success: true, 
            message: `Successfully made ${email} the first admin!`,
            user: { email, role: 'admin' }
          });
        } else {
          res.status(500).send({ 
            success: false, 
            message: 'Failed to update user role' 
          });
        }
      } catch (error) {
        res.status(500).send({ 
          message: 'Error creating first admin', 
          error: error.message 
        });
      }
    });

    // Create new admin by email (admin only)
    app.post('/users/create-admin', verifyAdmin, async (req, res) => {
      try {
        const { email } = req.body;
        
        if (!email) {
          return res.status(400).send({ 
            success: false,
            message: 'Email is required' 
          });
        }

        // Check if user already exists
        const existingUser = await usersCollection.findOne({ email: email });
        
        if (existingUser) {
          // User exists, just update to admin if not already
          if (existingUser.role === 'admin') {
            return res.status(400).send({ 
              success: false,
              message: 'This user is already an admin' 
            });
          }
          
          // Update existing user to admin
          const result = await usersCollection.updateOne(
            { email: email },
            { 
              $set: { 
                role: 'admin',
                updatedAt: new Date()
              } 
            }
          );
          
          if (result.modifiedCount > 0) {
            return res.send({ 
              success: true, 
              message: `${email} has been promoted to admin`,
              user: existingUser
            });
          }
        } else {
          // Create new admin user with placeholder data
          const newAdmin = {
            name: email.split('@')[0], // Use email prefix as placeholder name
            email: email,
            photo: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=dc2626&color=fff&size=200`, // Placeholder avatar
            role: 'admin',
            createdAt: new Date(),
            updatedAt: new Date()
          };
          
          const result = await usersCollection.insertOne(newAdmin);
          
          if (result.insertedId) {
            return res.send({ 
              success: true, 
              message: `${email} has been added as admin. Name and photo will update when they login with Google.`,
              insertedId: result.insertedId,
              user: newAdmin
            });
          }
        }
        
        res.status(500).send({ 
          success: false,
          message: 'Failed to create admin' 
        });
        
      } catch (error) {
        res.status(500).send({ 
          success: false,
          message: 'Error creating admin', 
          error: error.message 
        });
      }
    });

    // Update user role to admin (admin only)
    app.patch('/users/admin/:id', verifyAdmin, async (req, res) => {
      try {
        const id = req.params.id;
        const filter = { _id: new ObjectId(id) };
        const updateDoc = {
          $set: {
            role: 'admin',
            updatedAt: new Date()
          }
        };
        
        const result = await usersCollection.updateOne(filter, updateDoc);
        
        if (result.modifiedCount > 0) {
          res.send({ 
            success: true, 
            message: 'User promoted to admin successfully' 
          });
        } else {
          res.status(404).send({ 
            success: false, 
            message: 'User not found or already an admin' 
          });
        }
      } catch (error) {
        res.status(500).send({ 
          success: false, 
          message: 'Error updating user role', 
          error: error.message 
        });
      }
    });

    // Remove admin role from user (admin only)
    app.patch('/users/remove-admin/:id', verifyAdmin, async (req, res) => {
      try {
        const id = req.params.id;
        const filter = { _id: new ObjectId(id) };
        const updateDoc = {
          $set: {
            role: 'User',
            updatedAt: new Date()
          }
        };
        
        const result = await usersCollection.updateOne(filter, updateDoc);
        
        if (result.modifiedCount > 0) {
          res.send({ 
            success: true, 
            message: 'Admin privileges removed successfully' 
          });
        } else {
          res.status(404).send({ 
            success: false, 
            message: 'User not found or already a regular user' 
          });
        }
      } catch (error) {
        res.status(500).send({ 
          success: false, 
          message: 'Error removing admin role', 
          error: error.message 
        });
      }
    });

    // Delete user (admin only)
    app.delete('/users/:id', verifyAdmin, async (req, res) => {
      try {
        const id = req.params.id;
        const filter = { _id: new ObjectId(id) };
        
        const result = await usersCollection.deleteOne(filter);
        
        if (result.deletedCount > 0) {
          res.send({ 
            success: true, 
            message: 'User deleted successfully' 
          });
        } else {
          res.status(404).send({ 
            success: false, 
            message: 'User not found' 
          });
        }
      } catch (error) {
        res.status(500).send({ 
          success: false, 
          message: 'Error deleting user', 
          error: error.message 
        });
      }
    });

    // Orders API endpoint - Create new order
    app.post('/orders', async (req, res) => {
      try {
        const orderData = req.body;
        
        // Add timestamp and order status
        const order = {
          ...orderData,
          orderDate: new Date(),
          status: 'pending',
          orderNumber: `ORD-${Date.now()}`
        };
        
        const result = await ordersCollection.insertOne(order);
        res.status(201).send({ 
          success: true, 
          message: 'Order placed successfully!',
          orderId: result.insertedId,
          orderNumber: order.orderNumber
        });
      } catch (error) {
        res.status(500).send({ 
          success: false, 
          message: 'Error placing order', 
          error: error.message 
        });
      }
    });

    // Get all orders (admin only)
    app.get('/orders', verifyAdmin, async (req, res) => {
      try {
        const result = await ordersCollection.find().sort({ orderDate: -1 }).toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: 'Error fetching orders', error });
      }
    });

    // Update order status (admin only)
    app.patch('/orders/:id', verifyAdmin, async (req, res) => {
      try {
        const id = req.params.id;
        const { status } = req.body;
        
        // Validate status
        const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'on-the-way', 'delivered', 'completed', 'cancelled'];
        if (!validStatuses.includes(status)) {
          return res.status(400).send({ 
            success: false,
            message: 'Invalid status value' 
          });
        }
        
        const filter = { _id: new ObjectId(id) };
        const updateDoc = {
          $set: {
            status: status,
            updatedAt: new Date()
          }
        };
        
        const result = await ordersCollection.updateOne(filter, updateDoc);
        
        if (result.modifiedCount > 0) {
          res.send({ 
            success: true, 
            message: 'Order status updated successfully' 
          });
        } else {
          res.status(404).send({ 
            success: false, 
            message: 'Order not found' 
          });
        }
      } catch (error) {
        res.status(500).send({ 
          success: false,
          message: 'Error updating order status', 
          error: error.message 
        });
      }
    });

    // Delete order (admin only)
    app.delete('/orders/:id', verifyAdmin, async (req, res) => {
      try {
        const id = req.params.id;
        const filter = { _id: new ObjectId(id) };
        
        const result = await ordersCollection.deleteOne(filter);
        
        if (result.deletedCount > 0) {
          res.send({ 
            success: true, 
            message: 'Order deleted successfully' 
          });
        } else {
          res.status(404).send({ 
            success: false, 
            message: 'Order not found' 
          });
        }
      } catch (error) {
        res.status(500).send({ 
          success: false,
          message: 'Error deleting order', 
          error: error.message 
        });
      }
    });

    // Reviews API endpoints
    // Get all reviews
    app.get('/reviews', async (req, res) => {
      try {
        const result = await reviewsCollection.find().sort({ date: -1 }).toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: 'Error fetching reviews', error });
      }
    });

    // Post a new review
    app.post('/reviews', async (req, res) => {
      try {
        const reviewData = req.body;
        const review = {
          ...reviewData,
          createdAt: new Date()
        };
        
        const result = await reviewsCollection.insertOne(review);
        res.status(201).send({ 
          success: true, 
          message: 'Review submitted successfully!',
          reviewId: result.insertedId
        });
      } catch (error) {
        res.status(500).send({ 
          success: false, 
          message: 'Error submitting review', 
          error: error.message 
        });
      }
    });
    
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    //await client.close();
  }
}
run().catch(console.dir);



app.get('/',(req,res)=>{
    res.send('server is running');
})
//hfshfdhsfht
app.listen(port,()=>{
    console.log(`server is sitting on port ${port}`);
})