# API

Development endpoints: `POST /v1/device/enroll`, `POST /v1/policy/decide`, `POST /v1/instagram/usage`, `POST /v1/videos/submit`, `GET /v1/library`. Enrolled device endpoints require `Authorization: Bearer <device-token>`.

Administrator operations use `X-Admin-Token` during bootstrap: `POST /v1/admin/videos/:submissionId/approve`, `POST /v1/admin/videos/:submissionId/revoke`, and `POST /v1/admin/devices/:deviceId/revoke`. Replace this bootstrap header with authenticated admin sessions before production deployment.

`/v1/policy/decide` returns `ALLOW`, `BLOCK`, or `PENDING`. The only YouTube allow path is an active, human-approved individual video ID. Classifier errors produce `AMBIGUOUS` and blocked access.
