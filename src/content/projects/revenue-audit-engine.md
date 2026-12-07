---
title: "Revenue audit engine"
org: Nesma Airlines
period: "2022–2025"
order: 6
summary: >-
  An audit engine, personally designed and developed, that automates 38 existing Finance and Revenue Management rule categories, checking every ticket against filed fare rules and contracted fees. Finance reviewed all 1,305 breaches it flagged in one quarter and accepted about 95%.
stack: ["Excel & VBA", Power Query, pandas, Amadeus billing files]
skills: [revenue-assurance, bi-and-reporting, programming, source-systems]
metrics:
  - value: "1,305"
    label: rule breaches found in one quarter across 170 sales partners
  - value: "~USD 106K"
    label: potential revenue leakage identified
  - value: "~95%"
    label: acceptance rate on all 1,305 flagged breaches, reviewed by Finance
  - value: "38"
    label: existing Finance and RM rule categories automated
screenshots: []
bullets:
  - text: "Role: Revenue Manager, Nesma Airlines."
    cv: []
  - "Personally designed and developed the complete engine, automating 38 existing Finance and Revenue Management rule categories."
  - text: "Checks every ticket against filed fare rules and contracted fees, and flags refunds without the required penalty, refunds on non-refundable fares, late cancellations of issued tickets, and churning (an agent booking and cancelling the same seats again and again)."
    cv: []
  - text: "Ran a manual check in parallel before relying on the automation."
    cv: [sda]
  - "One quarter: 1,305 rule breaches across 170 sales partners, about USD 106K in potential revenue leakage identified, audited in weekly periods. About 957 were refunds, 171 voids and 100 commission cases. Finance manually reviewed all 1,305 flagged breaches and accepted about 95%."
  - "Found 24,201 repeated booking and cancellation loops (churning): about USD 108K in avoidable GDS fees supporting eligible agency ADMs (subject to approval and enforcement). A monthly GDS churning violations report by agent backed the new churning limits in the ADM rules."
  - text: "The problem was finding agent rule breaches and raising debit memos at the airline's scale without an outside audit company."
    cv: []
  - text: "Two audit streams ran. The fare audit stored newly created fare bases and values in a table, then used rule logic and a lookup to flag differences between coded and used values."
    cv: []
  - text: "Example: promotional booking classes are non-refundable, so any ticket in them with a refund action is flagged."
    cv: []
  - text: "The billing audit checked GDS billing data for cost per segment per territory against contracted prices, plus churning and passive segments not cancelled."
    cv: []
  - text: "A Python desktop decoder reads the monthly GDS billing files and writes churning and passive-segment reports, a top-10 agents summary and a transaction report. Every decision is a fixed rule; no AI model is involved. Churning is repeated booking and cancelling beyond a set limit."
    cv: []
  - text: "Finance's roughly 95% is an acceptance rate on all 1,305 flagged breaches, not an accuracy measure; breaches the rules missed were not counted."
    cv: []
  - text: "Where cases were rejected, the usual cause was a rule that had not been properly filed, so there was nothing to charge against. The fix is upstream, in the rule data."
    cv: []
---
