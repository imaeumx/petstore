<!--
Sync Impact Report
Version change: template -> 1.0.0
Modified principles: all placeholder principles replaced with project-specific principles
Added sections: Delivery Constraints; Quality Gates & Workflow
Removed sections: none
Templates requiring updates: ✅ reviewed .specify/templates/plan-template.md, spec-template.md, tasks-template.md; no content changes required
Follow-up TODOs: none
-->

# Petstore Constitution

## Core Principles

### I. User Journeys First
Every change MUST be traceable to a customer or operator journey, such as browsing pets,
filtering inventory, managing a cart, checking out, fulfilling orders, or administering
catalog data. Each story MUST be independently testable and deliverable so the product can
ship in small increments without blocking unrelated work.

### II. Contract-First Full Stack
Backend APIs, frontend screens, and shared data shapes MUST be designed together before
implementation starts. The Spring Boot API is the source of truth for business rules,
React is the presentation layer, and PostgreSQL is the durable system of record. Public
API behavior, request validation, and response schemas MUST be documented and verified.

### III. Test Evidence Before Merge
New behavior MUST be backed by automated tests before merge. Service logic, repository
queries, controllers, and critical UI flows MUST have focused coverage. API changes MUST
include integration or contract checks, and bug fixes MUST add a regression test that fails
without the fix.

### IV. Safe Data and Order Integrity
Customer, catalog, inventory, cart, and order data MUST preserve integrity across the full
stack. Database changes MUST use explicit migrations, validate referential consistency, and
protect irreversible operations. Authentication, authorization, and payment-adjacent flows
MUST fail closed and never expose secrets or internal-only records to the browser.

### V. Observable, Simple, and Releasable
Every production path MUST be diagnosable through structured logs, health checks, and clear
error responses. The implementation MUST stay as simple as possible for the current scope,
avoid speculative abstractions, and remain deployable on Render free-tier services without
requiring paid-only infrastructure.

## Delivery Constraints

The stack is fixed for this product: Java Spring Boot for the backend, PostgreSQL for data
storage, React for the frontend, Tailwind and MUI for UI composition, and Render as the
deployment target. New services, frameworks, or managed infrastructure MAY be introduced
only when they are required by the feature and when they do not break the free-tier
deployment plan.

Database schema evolution MUST be handled with migrations. Environment-specific settings
MUST be externalized. Secrets MUST never be committed to source control or embedded in the
client bundle. Browser code MUST only call documented backend endpoints.

## Quality Gates & Workflow

Every feature MUST include a brief implementation plan, explicit acceptance criteria, and a
test strategy before coding begins. Merge readiness requires passing tests for touched
layers, no unresolved critical defects, and a reviewable diff that keeps the change focused.

UI work MUST preserve accessibility basics: semantic structure, keyboard reachability, clear
labels, and readable contrast. Data-heavy features SHOULD include seed data or repeatable
setup steps so they can be validated quickly in local and preview environments.

## Governance

This constitution supersedes informal conventions and feature-level habits. Any amendment
MUST state the reason for change, the behavioral impact, and the migration required for
active work.

Versioning uses semantic versioning: MAJOR for incompatible governance changes or principle
removals, MINOR for new principles or materially expanded guidance, and PATCH for wording or
clarification updates. Ratification date records the original adoption date; last amended date
records the most recent approved change.

All implementations and reviews MUST check compliance with the current constitution before
merge. If a feature violates a principle, the plan MUST document why the exception is needed
and what guardrail reduces the risk.

**Version**: 1.0.0 | **Ratified**: 2026-05-07 | **Last Amended**: 2026-05-07
