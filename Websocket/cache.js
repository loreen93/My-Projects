const express = require('express');
const NodeCache = require('node-cache');//store and retrieve cached data.

const app = express();//An instance of the Express application.
const cache = new NodeCache();// An instance of the node-cache module, used to store cached responses.

// Custom middleware for caching
function cacheMiddleware(req, res, next) {
  const key = req.originalUrl || req.url;
  const cachedData = cache.get(key);//retrieve the cached data using the key

  if (cachedData) {
    res.send(cachedData);//the data is already cached), the cached data is sent as the response.
  } else {
    res.sendResponse = res.send;//The original res.send function is saved to res.sendResponse.
    res.send = (body) => {
      cache.set(key, body, 60); // The cache key, derived from the request's original URL or URL. This ensures unique caching for each endpoint.Cache for 1 minute
      res.sendResponse(body);
    };
    next();
  }
}

app.get('/api/posts', cacheMiddleware, (req, res) => {
  // Logic to fetch and send posts data
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});