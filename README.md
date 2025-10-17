#  Backend Wizards Stage 0 - Profile API

##  Description
A simple REST API that returns my profile information and a random cat fact.
## to run
npm start

##  Endpoint
**GET /me**

Example Response:
```json
{
  "status": "success",
  "user": {
    "email": "youremail@example.com",
    "name": "Your Full Name",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-17T19:25:43.821Z",
  "fact": "Cats sleep for 70% of their lives."
}
