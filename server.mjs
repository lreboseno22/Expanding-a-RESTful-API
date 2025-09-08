// Imports
import express from 'express';
import userRoutes from './routes/userRoutes.mjs';
import postRoutes from './routes/postRoutes.mjs';

// Setup
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  const time = new Date();

  console.log(
    `-----
${time.toLocaleTimeString()}: Received a ${req.method} request to ${req.url}.`
  );

  if (req.body && Object.keys(req.body).length > 0) {
    console.log("Containing the data:");
    console.log(`${JSON.stringify(req.body)}`);
  }
  next();
});

// Valid API Keys.
let apiKeys = ["perscholas", "ps-example", "hJAsknw-L198sAJD-l3kasx"];

// New middleware to check for API keys!
// Note that if the key is not verified,
// we do not call next(); this is the end.
// This is why we attached the /api/ prefix
// to our routing at the beginning!
app.use("/api", function (req, res, next) {
  var key = req.query["api-key"];

  // Check for the absence of a key.
  if (!key) {
    // res.status(400);
    // return res.json({ error: "API Key Required" });
    next(error(400, "API Key Required"));
  }

  // Check for key validity.
  if (apiKeys.indexOf(key) === -1) {
    // res.status(401);
    // return res.json({ error: "Invalid API Key" });
    next(error(401, "Invalid API Key"));
  }

  // Valid key! Store it in req.key for route access.
  req.key = key;
  next();
});

// Routes
app.use('/api/users', userRoutes)
app.use('/api/posts', postRoutes)

// Global Err Handling
app.use(function(err, req, res, next){
    res.status(500).json({msg: err.message})
})

// Listener
app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
})