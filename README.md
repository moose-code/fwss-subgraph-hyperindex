# Filecoin Warm Storage Service HyperIndex Indexer

An Envio HyperIndex indexer for the Filecoin Warm Storage Service contract on Filecoin mainnet.

For full documentation, visit [https://docs.envio.dev](https://docs.envio.dev).

## Quick Start

1. Get a HyperSync API key from [https://envio.dev/app/api-tokens](https://envio.dev/app/api-tokens)
2. Install dependencies: `pnpm i`
3. Generate types: `pnpm codegen`
4. Run the indexer: `pnpm dev`

Visit http://localhost:8080 to see the GraphQL Playground (local password: `testing`).

## Events Indexed

- **DataSetCreated** - When a new dataset is created
- **PieceAdded** - When a piece is added to a dataset
- **FaultRecord** - When a fault is recorded
- **ServiceTerminated** - When a service is terminated

## Note

This is a boilerplate indexer that saves raw event data. Handler logic can be added to build more complex derived entities and aggregations as needed.

## Pre-requisites

- [Node.js v22+ (v24 recommended)](https://nodejs.org/en/download/current)
- [pnpm (use v8 or newer)](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/) or [Podman](https://podman.io/)
