# Retail Video Analytics Platform

AI-powered video analytics platform for supermarkets, retail chains, and shopping malls that transforms existing CCTV infrastructure into real-time business intelligence.

## Features

- **Operational Analytics**: Footfall counting, dwell time, heatmaps
- **Customer Behavior Insights**: Pathing, affinity, segmentation
- **Queue Management**: Real-time queue detection and alerts
- **Occupancy Monitoring**: Store-level capacity tracking
- **Loss Prevention**: Suspicious behavior detection with POS reconciliation

## Architecture

- **Edge**: C++ inference runtime on hardware accelerators (NVIDIA Jetson, Intel Movidius, Google Coral)
- **Cloud**: Node.js API, real-time analytics pipeline, WebSocket dashboard
- **Data**: Time-series storage, event streaming, audit logging

## Repository Structure

```
retail-video-analytics/
├── edge/                    # C++ edge inference service
├─��� cloud/                   # Node.js cloud platform
├── deployment/              # Docker & deployment configs
├── ci-cd/                   # CI/CD pipeline definitions
└── docs/                    # Architecture & design docs
```

## Getting Started

See `edge/README.md` and `cloud/README.md` for setup instructions.

## License

Proprietary - All rights reserved
