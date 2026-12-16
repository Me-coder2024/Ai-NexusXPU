# AI Nexus at Parul University

Club portal for applications and event registration.

Club applications and event registration use separate endpoints. An event registration belongs to a specific event ID, while the portal uses the signed-in session to handle member operations.

## Repository guide

- [route.ts](./src/app/api/applications/route.ts)
- [route.ts](./src/app/api/events/%5Bid%5D/register/route.ts)
- [security-and-updates.spec.ts](./tests/security-and-updates.spec.ts)

Check repeat registration and expired sessions with two test accounts.

[Earlier documentation at the reviewed revision](https://github.com/Me-coder2024/Ai-NexusXPU/blob/2927c2f5d6f64822c65de9abb837e2e01e25bb67/README.md)
