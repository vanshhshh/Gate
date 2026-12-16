<div align="center"><img src="https://raw.githubusercontent.com/vanshhshh/vanshhshh/main/assets/Gate.svg" width="70%" alt="GATE"/></div>

# GATE

Cross-border digital currency transfer prototype with dashboard, login, transfer and activity pages.

![Conceptual architecture](docs/portfolio-architecture.svg)

This is a simulation prototype, not a live CBDC settlement system or bank integration.

## Stack

React, TypeScript, Vite, Express and Drizzle ORM.

## Repository layout

- `client/` — application UI
- `server/` — API routes and storage
- `shared/` — shared schema

## Development

Install dependencies with `npm ci`. Review server and database configuration before running `npm run dev`. Available scripts include `npm run check` and `npm run build`. Do not use real funds or credentials in this prototype.
