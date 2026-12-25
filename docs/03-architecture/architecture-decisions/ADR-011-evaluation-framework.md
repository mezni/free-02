# ADR — Evaluation Framework

- Status: Proposed baseline; confirm with stakeholders.
- Date: TBD
- Decision owner: TBD

## Context
Agent quality must be measured before release/promotion.

## Decision drivers
Regression detection, reproducibility, quality gates.

## Considered options
Manual spot checks; automated golden dataset.

## Decision
Use versioned datasets, metrics and reproducible reports; introduce blocking gates by risk.

## Consequences
Evaluation scores do not replace security review.

## Security implications
Document threat assumptions, trust boundaries, required controls and verification tests before
production adoption.
