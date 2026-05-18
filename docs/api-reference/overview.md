---
sidebar_position: 1
---

# API Reference Overview

Base URL for all endpoints:

```
https://mvp.amlyou.com/api
```

## Endpoints

| Method | Endpoint | Rate Limit | Description |
|--------|----------|------------|-------------|
| `GET` | `/analysis/{wallet}` | 3 req/min | [Analyze a wallet address](./analysis#analyze-wallet) |
| `GET` | `/analysis/jobs/{jobID}` | 12 req/min | [Check analysis job status](./analysis#get-job-status) |
| `GET` | `/analysis/check/{wallet}` | 12 req/min | [Check if address is already analyzed](./analysis#check-address-analyzed) |
| `GET` | `/analysis/aggregated/{wallet}` | 12 req/min | [Get aggregated multi-network report](./analysis#get-aggregated-report) |

## Authentication

All API endpoints require an API key. You can obtain one from your dashboard at [amlyou.com](https://amlyou.com).

Pass your key via the `X-API-Key` header or `Authorization: Bearer ak_...` header. See [Authentication](../authentication) for details.

## Request Format

- Path parameters are required
- Query parameters are optional unless noted otherwise

## Response Format

All responses return JSON.

Error responses use this structure:

```json
{
  "error": {
    "code": "error_code",
    "message": "Human-readable description"
  }
}
```
