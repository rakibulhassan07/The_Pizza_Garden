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

    // Menu API endpoint
    app.get('/menu', async (req, res) => {
      try {
        const result = await menuCollection.find().toArray();
        res.send(result);
      } catch (error) {
        res.status(500).send({ message: 'Error fetching menu data', error });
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
          // User already exists, return without inserting
          res.send({ 
            message: 'User already exists',
            insertedId: null,
            user: existingUser 
          });
        } else {
          // New user, insert into database
          const newUser = {
            ...user,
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