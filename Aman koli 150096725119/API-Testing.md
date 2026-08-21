// GET    http://localhost:3000/

// POST   http://localhost:3000/register
// Body:
// {
//   "username": "aman",
//   "email": "aman@gmail.com",
//   "password": "123456"
// }

// POST   http://localhost:3000/login
// Body:
// {
//   "username": "aman",
//   "password": "123456"
// }

// GET    http://localhost:3000/hospitals

// GET    http://localhost:3000/hospitals/available

// GET    http://localhost:3000/hospitals/:id

// POST   http://localhost:3000/hospitals
// Body:
// {
//   "name": "City Hospital",
//   "city": "Mumbai",
//   "totalBeds": 500,
//   "availableBeds": 120
// }

// PUT    http://localhost:3000/hospitals/:id
// Body:
// {
//   "availableBeds": 200
// }

// DELETE http://localhost:3000/hospitals/:id