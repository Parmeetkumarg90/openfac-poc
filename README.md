# OpenFGA POC (`openfga-poc`)

A minimal NestJS + OpenFGA + PostgreSQL proof-of-concept following the `lms-backend` bounded-context & CQRS structure (`src/modules/shared` + `src/modules/identity`).

## Branch Authorization Model

- **Types**: `user`, `branch`
- **Roles**: `branch_admin`, `manager`, `clerk`, `teller`

| Permission | `branch_admin` | `manager` | `clerk` | `teller` |
| :--- | :---: | :---: | :---: | :---: |
| `can_manage_branch` | ✅ | ❌ | ❌ | ❌ |
| `can_approve_loans` | ✅ | ✅ | ❌ | ❌ |
| `can_manage_records` | ✅ | ✅ | ✅ | ❌ |
| `can_process_cash` | ✅ | ❌ | ❌ | ✅ |
| `can_view_branch` | ✅ | ✅ | ✅ | ✅ |

## Quick Start

```bash
docker compose up -d --build
```

- **Backend**: `http://localhost:3001`
- **OpenFGA HTTP API**: `http://localhost:8090`
- **OpenFGA Playground**: `http://localhost:3006`
- **PostgreSQL**: `localhost:5433`

## API Endpoints

### Grant Relationship
```bash
curl -X POST http://localhost:3001/authorization/tuples \
  -H "Content-Type: application/json" \
  -d '{"user":"user:bob","relation":"teller","object":"branch:1"}'
```

### Check Permission
```bash
curl -X POST http://localhost:3001/authorization/check \
  -H "Content-Type: application/json" \
  -d '{"user":"user:bob","relation":"can_process_cash","object":"branch:1"}'
```

### Revoke Relationship
```bash
curl -X DELETE http://localhost:3001/authorization/tuples \
  -H "Content-Type: application/json" \
  -d '{"user":"user:bob","relation":"teller","object":"branch:1"}'
```
