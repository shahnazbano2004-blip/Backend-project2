// Import the built-in 'url' module
const url = require('url');

// Sample website URL
const website = 'https://www.example.com/products?category=books&price=low';

// Parse the URL
const parsedUrl = url.parse(website, true);

// Display components of the URL
console.log('Protocol:', parsedUrl.protocol);
console.log('Host:', parsedUrl.host);
console.log('Pathname:', parsedUrl.pathname);
console.log('Query Object:', parsedUrl.query);

// Access specific query parameters
console.log('Category:', parsedUrl.query.category);
console.log('Price:', parsedUrl.query.price);

// Construct a new URL object using the WHATWG URL API (modern way)
const myUrl = new URL('https://nodejs.org/api/url.html');

// Modify URL parts
myUrl.pathname = '/docs';
myUrl.search = '?topic=nodejs&level=beginner';

// Display the updated URL
console.log('\nModified URL:', myUrl.href);
