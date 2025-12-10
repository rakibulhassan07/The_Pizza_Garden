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

    // Get all orders (optional - for admin)
    app.get('/orders', async (req, res) => {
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