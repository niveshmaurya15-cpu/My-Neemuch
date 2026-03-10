# API Specification (v1)

Base URL: `/api/v1`

## Auth
- `POST /auth/signup`
- `POST /auth/login`
- `POST /auth/verify-otp`
- `POST /auth/refresh-token`
- `POST /auth/logout`

## User Profile
- `GET /users/me`
- `PATCH /users/me`
- `GET /users/me/saved`
- `POST /users/me/saved/:placeId`
- `DELETE /users/me/saved/:placeId`

## Explore / Places
- `GET /places?category=&q=&lat=&lng=&radius=&sort=`
- `GET /places/:id`
- `GET /places/:id/nearby`
- `POST /places/:id/reviews`
- `GET /places/:id/reviews`

## Map
- `GET /map/markers?types=&bbox=&zoom=`
- `GET /map/clusters?bbox=&zoom=`

## Events
- `GET /events?from=&to=&category=`
- `GET /events/:id`
- `POST /events/:id/register`
- `DELETE /events/:id/register`
- `POST /events/:id/reminder`

## Marketplace
- `GET /shops?category=&q=&lat=&lng=`
- `GET /shops/:id`
- `POST /shops` (owner/admin)
- `PATCH /shops/:id` (owner/admin)
- `POST /shops/:id/offers` (owner/admin)

## Services
- `GET /services/providers?category=&q=&available=`
- `GET /services/providers/:id`
- `POST /services/bookings`
- `GET /services/bookings/:id`
- `PATCH /services/bookings/:id/status` (provider/admin)

## Community
- `GET /community/posts?type=&cursor=`
- `POST /community/posts`
- `POST /community/posts/:id/like`
- `POST /community/posts/:id/comments`
- `POST /community/posts/:id/report`

## News
- `GET /news?category=&cursor=`
- `GET /news/:id`

## Tourist Guides
- `GET /guides`
- `GET /guides/:id`

## Emergency
- `GET /emergency/contacts`
- `GET /emergency/hospitals?lat=&lng=`
- `POST /emergency/sos`

## Jobs
- `GET /jobs?type=&q=&salaryMin=&salaryMax=`
- `GET /jobs/:id`
- `POST /jobs` (business/admin)
- `POST /jobs/:id/apply`

## Admin
- `GET /admin/metrics`
- `GET /admin/reports`
- `PATCH /admin/reports/:id`
- `POST /admin/announcements`

## Response Envelope
```json
{
  "success": true,
  "data": {},
  "meta": {
    "requestId": "uuid",
    "pagination": {
      "nextCursor": "abc"
    }
  },
  "error": null
}
```
