# Namane Supply OS v1

A Vite + React + TypeScript website and operating-system style front-end for **Namane Supply**, a Johannesburg-based CO2 laser cutting and engraving studio focused on non-metal fabrication.

## Positioning

Namane Supply provides precision CO2 manufacturing services for:
- Leather tags, patches, and labels
- Acrylic signage
- MDF and plywood product components
- Prototyping and short-run production
- Sustainability-focused fabrication and education

### Service boundaries
- No metal cutting
- No fiber laser services
- No CNC routing
- No UV printing

Supported materials:
- Leather
- MDF
- Plywood
- Acrylic
- Fabric
- Glass engraving only
- Slate engraving

## Features in v1

- Premium industrial public-facing homepage with business-ready sections
- Service catalog with realistic descriptions
- Quote workflow visualization from request to delivery
- Internal OS-style production dashboard mock with job status cards
- Sustainability strategy section and waste-reduction narrative
- CO2 laser education simulator UI (expandable for backend integration)
- Market segmentation section for target industries
- Detailed quote request form scaffold
- Production context and commercial terms embedded in UI:
  - Bed size: 900mm x 1200mm
  - Retail minimum: R250
  - B2B minimum: R500
  - Setup/design fee: R150–R350
  - Custom design: R350/hour
- Retainer packages:
  - Starter: R4,500/month for 300 minutes
  - Growth: R9,800/month for 850 minutes
  - Production: R18,000/month for 1,600 minutes with priority turnaround

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview build:

```bash
npm run preview
```

## Tech stack

- Vite
- React
- TypeScript (strict)
- CSS (clean global + component sectioning)

## Roadmap

- Backend quote submission endpoint + file upload storage
- Client portal authentication and live order tracking
- Dynamic simulation engine with validated cut/engrave parameter models
- Real production metrics, throughput, and queue forecasting
- Admin controls for pricing, retainers, and workflow automation
- ERP integrations for procurement, inventory, and invoicing
