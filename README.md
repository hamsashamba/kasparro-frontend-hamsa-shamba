# Kasparro Frontend Engineering Assignment

This repository contains my submission for the **Kasparro Frontend Engineering Assignment**.

The goal of this project is to demonstrate frontend system thinking, component architecture, state management and the ability to translate an AI-native product concept into a clear, production-ready UI - strictly aligned with the assignment requirements.

---

## Tech Stack

- **Next.js** (App Router)
- **TypeScript**
- **React**
- **Tailwind CSS**
- **Mocked JSON data** 

---

## Project Overview

Kasparro is an AI-native SEO platform designed to help brands understand how they are represented inside AI-generated answers.

This frontend implementation focuses on:
- Clear separation between **public (marketing)** and **app (product)** surfaces
- Data-driven UI using mocked audit outputs
- Modular component architecture
- Clean routing and layout structure

No backend, authentication or live AI systems are implemented - all data is mocked as allowed by the assignment.

---

## Application Structure

### Public Pages

These pages explain what Kasparro does and bridge users toward the product.

- `/` — **Home**
  - Clear value proposition
  - High-level overview of AI-SEO
  - CTA to run a mocked AI-SEO audit

- `/platform` — **Product Overview**
  - Audit pipeline flow (Input → Modules → Output)
  - Data Kasparro consumes
  - Outputs brands receive
  - Difference from traditional SEO tools

- `/about` — **About**
  - Mission
  - Product philosophy
  - Vision for AI-first search

---

### App Pages

These pages represent the authenticated product experience.

- `/app` — **App Landing**
  - Entry point to product sections

- `/app/dashboard` — **Dashboard**
  - High-level brand snapshot
  - Summary metrics (as defined in the assignment)

- `/app/audit` — **Core Product Screen**
  - Left sidebar navigation of audit modules
  - Seven AI audit modules
  - Each module includes:
    - Score
    - Issues
    - Recommendations

- `/app/architecture` — **System Architecture**
  - Input Assembler
  - Context Pack
  - Audit Modules
  - Output Surfaces
  - Frontend responsibility

---

## Audit Modules

The system models **seven independent AI audit modules**, each focused on a single dimension of brand intelligence:

1. AI Visibility  
2. EEAT (Experience, Expertise, Authority, Trust)  
3. Brand Consistency  
4. Non-Branded Discovery  
5. Content Authority  
6. Reputation & Sentiment  
7. AI Risk & Hallucination  

These modules are:
- Represented in mocked JSON data
- Displayed in the Audit UI
- Referenced in the Architecture page

---

## Architecture & Design Decisions

### Routing & Layouts
- Next.js App Router is used throughout
- Public and app sections are separated using route groups
- Dedicated layouts for public pages and app pages

### Component Architecture
- `components/layout` — shared layouts
- `components/features` — feature-level components (audit, dashboard)
- `components/ui` — reusable UI primitives

### State Management
- Local React state for UI interactions
- React Context for shared brand selection
- No unnecessary global state

### Data Modeling
- Strongly typed TypeScript interfaces
- Mocked JSON files simulate backend responses
- No hard-coded JSX content for audit data

---

## Responsiveness

- Layouts are responsive and mobile-safe
- App navigation is horizontal
- Audit module navigation remains in a left sidebar (as specified in the assignment)

---

## Assumptions & Constraints

- Authentication is not implemented (assumed logged-in user)
- All data is mocked
- Visual design is intentionally minimal to prioritize clarity and structure
- No external APIs or backend services are used

---

## Running the Project Locally

```bash
npm install
npm run dev
```
The application will be available at http://localhost:3000.

## Deployment

The project is deployment-ready and can be deployed directly to Vercel as a Next.js application.

## Notes

This project was built strictly according to the assignment instructions, without adding extra features or deviating from the defined scope.

The focus was on:

- Clear system understanding

- Clean frontend architecture

- Production-oriented implementation