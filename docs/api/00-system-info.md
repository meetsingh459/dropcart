# GET /api/v1/system/info

Returns which build is running and where. No login needed.

## 200 OK

{
  "name": "dropcart",
  "version": "0.0.1",
  "environment": "local",
  "serverTime": "2026-12-19T05:10:00Z"
}

serverTime is UTC in ISO-8601 format and may include fractions of a second.
