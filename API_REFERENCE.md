# API Reference

## Base URL

- **Local**: `http://localhost:3000/api`
- **Production**: `https://your-domain/api`

## Authentication

All API endpoints (except `/api/auth/*`) require a valid session token.

### Get Session
```
GET /api/auth/session
```

### Sign In
```
POST /api/auth/callback/credentials

Body:
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### Sign Out
```
POST /api/auth/signout
```

## Students Endpoints

### List All Students
```
GET /api/students

Response:
[
  {
    "id": 1,
    "first_name": "Ahmed",
    "last_name": "Hassan",
    "email": "ahmed@example.com",
    "phone": "+212612345678",
    "date_of_birth": "2000-01-15",
    "address": "123 Main St",
    "city": "Casablanca",
    "country": "Morocco",
    "enrollment_date": "2023-09-01",
    "status": "active",
    "gpa": 3.75,
    "created_at": "2026-02-22T10:30:00Z",
    "updated_at": "2026-02-22T10:30:00Z"
  }
]
```

### Create Student
```
POST /api/students

Body:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "dateOfBirth": "2000-01-15",
  "address": "123 Main St",
  "city": "New York",
  "country": "USA",
  "status": "active",
  "gpa": 3.8
}

Response: 201 Created
{
  "id": 2,
  "first_name": "John",
  "last_name": "Doe",
  ...
}
```

### Get Student by ID
```
GET /api/students/{id}

Response:
{
  "id": 1,
  "first_name": "Ahmed",
  ...
}
```

### Update Student
```
PUT /api/students/{id}

Body:
{
  "firstName": "Ahmed",
  "lastName": "Hassan",
  "email": "ahmed@example.com",
  "phone": "+212612345678",
  "dateOfBirth": "2000-01-15",
  "address": "123 Main St",
  "city": "Casablanca",
  "country": "Morocco",
  "status": "active",
  "gpa": 3.75
}

Response: 200 OK
{
  "id": 1,
  "first_name": "Ahmed",
  ...
}
```

### Delete Student
```
DELETE /api/students/{id}

Response: 200 OK
{
  "message": "Student deleted successfully"
}
```

## Error Responses

### Unauthorized
```
HTTP 401 Unauthorized

{
  "error": "Unauthorized"
}
```

### Not Found
```
HTTP 404 Not Found

{
  "error": "Student not found"
}
```

### Validation Error
```
HTTP 400 Bad Request

{
  "error": "Invalid email format"
}
```

### Server Error
```
HTTP 500 Internal Server Error

{
  "error": "Failed to fetch students"
}
```

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Not authenticated |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

## Field Validation

### Student Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| firstName | string | Yes | 1-100 chars |
| lastName | string | Yes | 1-100 chars |
| email | string | Yes | Valid email, unique |
| phone | string | No | Valid phone format |
| dateOfBirth | date | No | Valid date |
| address | string | No | 0-255 chars |
| city | string | No | 0-100 chars |
| country | string | No | 0-100 chars |
| status | enum | Yes | active, inactive, graduated, suspended |
| gpa | number | No | 0.00 to 4.00 |

## Rate Limiting

Currently no rate limiting implemented. 
For production deployment, consider adding:
- Request rate limiting per IP
- Session-based request limits
- Database query optimization

## CORS

CORS is handled by Next.js same-origin policy.
- Requests from the same domain are allowed
- Cross-origin requests will be blocked

## Caching

Some endpoints support caching headers:
```
Cache-Control: public, s-maxage=10, stale-while-revalidate=59
```

## Testing API Endpoints

### Using cURL

```bash
# Get all students
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/students

# Create student
curl -X POST -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com"}' \
  http://localhost:3000/api/students

# Update student
curl -X PUT -H "Content-Type: application/json" \
  -d '{"firstName":"Jane","status":"inactive"}' \
  http://localhost:3000/api/students/1

# Delete student
curl -X DELETE \
  http://localhost:3000/api/students/1
```

### Using Postman

1. Import endpoints from this document
2. Set authentication type to "Bearer Token"
3. Add token from session
4. Test each endpoint

### Using JavaScript/Fetch

```javascript
// Get students
const response = await fetch('/api/students');
const students = await response.json();

// Create student
const newStudent = await fetch('/api/students', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com'
  })
});
```

## Webhooks

Not currently implemented. 
Future versions may support:
- Student enrollment notifications
- GPA milestone alerts
- Account activity webhooks
