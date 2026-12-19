---
title: Logic, automata and decidability
type: project
weight: 40
summary: Understanding which reasoning problems admit algorithms, and what makes them tractable.
show_date: false
share: false
---

Which questions about programs can an algorithm answer? Many fundamental verification and synthesis problems are undecidable in general. The challenge is to find meaningful restrictions under which automated reasoning becomes possible, without losing the behaviors we need to understand.

We use logic and automata to map this boundary. We identify decidable classes of programs and logical theories, develop decision procedures, and establish their computational complexity. These results explain both the limits of automated reasoning and the structure that makes new verification and synthesis algorithms possible.

We also study counting problems for automata. A symbolic automaton can describe a large set of inputs with a single predicate on a transition. How can we estimate the number of words of a given length that it accepts? A related problem arises in concurrency, where many words can describe the same execution up to reordering independent actions. Here we want to count each distinct trace once.

## Selected publications

- [Approximate Counting for Symbolic Automata]({{< relref "/publication/2027/2027-popl-decolnet-symbolic-automata-counting" >}}). POPL 2027.
- [Counting and Sampling Traces in Regular Languages]({{< relref "/publication/2026/2026-popl-decolnet-counting-sampling-traces" >}}). POPL 2026.
- [The Decision Problem for Regular First-Order Theories]({{< relref "/publication/2025/The Decision Problem for Regular First-Order Theories" >}}). POPL 2025.
- [Decidable Verification of Uninterpreted Programs]({{< relref "/publication/2019/2019-popl-mathur-verification-of-coherent-programs" >}}). POPL 2019.

[All projects]({{< relref "/projects" >}})
