# API Examples

Base URL:

```text
http://localhost:3000
```

## Register Elder

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mr. Sharma",
    "email": "elder@example.com",
    "password": "password123",
    "age": 72,
    "role": "elder"
  }'
```

## Register Caregiver

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rahul Sharma",
    "email": "caregiver@example.com",
    "password": "password123",
    "age": 38,
    "role": "caregiver"
  }'
```

## Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "elder@example.com",
    "password": "password123"
  }'
```

Copy the `accessToken` from the response and use it for protected requests.

## Create Caregiver Profile

```bash
curl -X POST http://localhost:3000/caregivers \
  -H "Authorization: Bearer <caregiverToken>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "<caregiverUserId>",
    "name": "Rahul Sharma",
    "phone": "+919876543210",
    "relationship": "Son"
  }'
```

## Link Elder To Caregiver

Use the elder's backend account ID and their normal login password.

```bash
curl -X POST http://localhost:3000/caregivers/link-elder \
  -H "Authorization: Bearer <caregiverToken>" \
  -H "Content-Type: application/json" \
  -d '{
    "caregiverId": "<caregiverUserId>",
    "elderId": "<elderUserId>",
    "elderPassword": "password123"
  }'
```

## List Linked Elders

```bash
curl http://localhost:3000/caregivers/<caregiverUserId>/elders \
  -H "Authorization: Bearer <caregiverToken>"
```

## Send Health Record

```bash
curl -X POST http://localhost:3000/health \
  -H "Authorization: Bearer <elderToken>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "<elderUserId>",
    "heartRate": 82,
    "steps": 5120,
    "sleepHours": 7.5,
    "batteryLevel": 82,
    "timestamp": "2026-06-06T09:00:00.000Z"
  }'
```

## Get Latest Health

```bash
curl http://localhost:3000/health/latest/<elderUserId> \
  -H "Authorization: Bearer <elderOrCaregiverToken>"
```

## Send Voice Conversation

```bash
curl -X POST http://localhost:3000/voice \
  -H "Authorization: Bearer <elderToken>" \
  -F "userId=<elderUserId>" \
  -F "transcript=I am feeling tired today"
```

Optional future audio upload field:

```bash
curl -X POST http://localhost:3000/voice \
  -H "Authorization: Bearer <elderToken>" \
  -F "userId=<elderUserId>" \
  -F "transcript=I am feeling tired today" \
  -F "audio=@voice-note.m4a"
```

## Get Voice History

```bash
curl http://localhost:3000/voice/history/<elderUserId> \
  -H "Authorization: Bearer <elderOrCaregiverToken>"
```

## Send SOS Event

```bash
curl -X POST http://localhost:3000/sos \
  -H "Authorization: Bearer <elderToken>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "<elderUserId>",
    "message": "Emergency button pressed",
    "timestamp": "2026-06-06T09:05:00.000Z"
  }'
```

## Get SOS Events

```bash
curl http://localhost:3000/sos/<elderUserId> \
  -H "Authorization: Bearer <elderOrCaregiverToken>"
```

## Dashboard

```bash
curl http://localhost:3000/dashboard/<elderUserId> \
  -H "Authorization: Bearer <elderOrCaregiverToken>"
```

Sample dashboard shape:

```json
{
  "latestHealth": {
    "heartRate": 82,
    "steps": 5120,
    "sleepHours": 7.5,
    "batteryLevel": 82
  },
  "latestVoiceInteraction": {
    "transcript": "I am feeling tired today",
    "aiResponse": "Thank you for sharing. Please rest and drink some water."
  },
  "recentAlerts": [],
  "wellnessSummary": {
    "score": 8.7,
    "status": "Good",
    "insights": [
      "Activity is within the normal range.",
      "Sleep looks stable."
    ]
  }
}
```
