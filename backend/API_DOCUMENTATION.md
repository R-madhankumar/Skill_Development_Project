# DevTrack API Documentation

**Base URL:** `http://localhost:5000/api`

**Authentication:** JWT Bearer token in `Authorization` header
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### Register

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "Madhan Kumar",
  "email": "madhan@srm.edu.in",
  "password": "test1234",
  "role": "student",
  "regNo": "922523205082",
  "dept": "CSE",
  "year": 2,
  "section": "A",
  "batch": "2023-27",
  "secretCode": "SRMSTAFF2024" // Only for role='staff'
}
```

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "67a8f1c3e8b4a2f5c9d1e2",
    "name": "Madhan Kumar",
    "email": "madhan@srm.edu.in",
    "role": "student",
    "regNo": "922523205082",
    "dept": "CSE",
    "year": 2,
    "section": "A",
    "batch": "2023-27",
    "githubHandle": null,
    "leetcodeHandle": null
  }
}
```

**Error Responses:**
- `400 Bad Request`: Missing required fields
- `400 Bad Request`: Email already registered
- `400 Bad Request`: Invalid secret code for staff

---

### Login

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "madhan@srm.edu.in",
  "password": "test1234",
  "secretCode": "SRMSTAFF2024" // Only for staff
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "67a8f1c3e8b4a2f5c9d1e2",
    "name": "Madhan Kumar",
    "email": "madhan@srm.edu.in",
    "role": "student",
    "regNo": "922523205082",
    "dept": "CSE",
    "year": 2,
    "section": "A",
    "batch": "2023-27",
    "githubHandle": null,
    "leetcodeHandle": null
  }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid credentials
- `400 Bad Request`: Wrong secret code for staff

---

## 👨‍🎓 Student Endpoints

### Get Student Profile

**Endpoint:** `GET /students/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "67a8f1c3e8b4a2f5c9d1e2",
    "name": "Madhan Kumar",
    "email": "madhan@srm.edu.in",
    "role": "student",
    "githubHandle": "R-madhankumar",
    "leetcodeHandle": "tourist"
  },
  "stats": {
    "xp": 165,
    "github": {
      "totalRepos": 25,
      "totalStars": 120,
      "activeDays": 45
    },
    "leetcode": {
      "easy": 50,
      "medium": 30,
      "hard": 5,
      "total": 85
    }
  }
}
```

**Error Responses:**
- `401 Unauthorized`: No token or invalid token

---

### Update LeetCode/GitHub Handles

**Endpoint:** `PUT /students/handles`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "githubHandle": "R-madhankumar",
  "leetcodeHandle": "tourist"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "67a8f1c3e8b4a2f5c9d1e2",
    "name": "Madhan Kumar",
    "email": "madhan@srm.edu.in",
    "githubHandle": "R-madhankumar",
    "leetcodeHandle": "tourist"
  },
  "stats": {
    "xp": 165,
    "github": {
      "totalRepos": 25,
      "totalStars": 120,
      "activeDays": 45
    },
    "leetcode": {
      "easy": 50,
      "medium": 30,
      "hard": 5,
      "total": 85
    }
  }
}
```

**Notes:**
- Sends requests to GitHub API and LeetCode GraphQL to fetch latest stats
- Automatically calculates XP:
  - LeetCode Easy: 2 points each
  - LeetCode Medium: 5 points each
  - LeetCode Hard: 10 points each
  - GitHub Repos: 3 points each
  - GitHub Stars: 1 point each
  - GitHub Active Days: 2 points each
- If fetch fails (invalid handle, rate limit), returns 0 stats but doesn't error

**Error Responses:**
- `401 Unauthorized`: No token or invalid token

---

## 👨‍💼 Staff Endpoints

### Get All Students

**Endpoint:** `GET /staff/students`

**Headers:**
```
Authorization: Bearer <staff_token>
```

**Response (200 OK):**
```json
[
  {
    "id": "67a8f1c3e8b4a2f5c9d1e2",
    "name": "Madhan Kumar",
    "email": "madhan@srm.edu.in",
    "regNo": "922523205082",
    "dept": "CSE",
    "year": 2,
    "section": "A",
    "batch": "2023-27",
    "githubHandle": "R-madhankumar",
    "leetcodeHandle": "tourist",
    "xp": 165,
    "github": {
      "totalRepos": 25,
      "totalStars": 120,
      "activeDays": 45
    },
    "leetcode": {
      "easy": 50,
      "medium": 30,
      "hard": 5,
      "total": 85
    }
  },
  // ... more students
]
```

**Error Responses:**
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: User is not staff

---

### Export Students to CSV

**Endpoint:** `GET /staff/export`

**Headers:**
```
Authorization: Bearer <staff_token>
```

**Response (200 OK):**
Returns CSV file with columns:
- name
- email
- regNo
- dept
- year
- section
- batch
- githubHandle
- leetcodeHandle
- xp
- githubTotalRepos
- githubTotalStars
- githubActiveDays
- leetcodeEasy
- leetcodeMedium
- leetcodeHard
- leetcodeTotal

**Download:**
```javascript
// In browser
window.open('http://localhost:5000/api/staff/export', '_blank')
```

**Error Responses:**
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: User is not staff

---

## 🔧 Error Handling

All errors follow this format:

```json
{
  "message": "Error description here"
}
```

### Common Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (no/invalid token) |
| 403 | Forbidden (wrong role) |
| 500 | Server Error |

---

## ⏱️ Rate Limiting

- **Limit:** 120 requests per minute per IP
- **Headers:**
  - `X-RateLimit-Limit: 120`
  - `X-RateLimit-Remaining: 95`
  - `X-RateLimit-Reset: 1705123456`

If exceeded:
```json
{
  "message": "Too many requests from this IP, please try again after a minute"
}
```

---

## 🔐 Security Notes

1. **JWT Token:** Expires in 7 days (configurable via `JWT_EXPIRES_IN` in `.env`)
2. **Staff Secret Code:** Set in `.env` as `STAFF_SECRET_CODE`
   - Current: `SRMSTAFF2024` (change for production!)
3. **Passwords:** Hashed with bcryptjs (10 salt rounds)
4. **Tokens:** Signed with HS256

---

## 📝 Example Flows

### Register & Get Started (Student)
```
1. POST /auth/register
2. GET /students/me (using returned token)
3. PUT /students/handles (to sync LeetCode/GitHub)
4. GET /students/me (to see updated stats)
```

### Staff View & Export
```
1. POST /auth/login (with secretCode)
2. GET /staff/students
3. GET /staff/export (download CSV)
```

---

## 🚀 Deployment URLs (When Ready)

Backend: `https://devtrack-api.railway.app` (or similar)
Frontend: `https://devtrack.vercel.app` (or similar)

Change `baseURL` in `axios.ts` to production URL.

---

## 📞 Support

For issues or questions:
1. Check console logs in browser DevTools
2. Check server logs in terminal (`npm run dev`)
3. Verify `.env` variables are set
4. Ensure MongoDB is running (local) or connected (Atlas)
