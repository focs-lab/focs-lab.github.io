---
title: Formal verification and testing for concurrent software
type: project
weight: 10
summary: Algorithms and tools for testing and verifying concurrent software, with a focus on race detection, predictive analysis, fuzzing, and weak memory.
show_date: false
share: false
---

A concurrent program can pass thousands of tests and still fail under a thread schedule that nobody anticipated. Weak memory and subtle synchronization make these failures difficult to reproduce—and even harder to rule out.

We develop algorithms for detecting races, predicting bugs from observed executions, and directing testing toward unexplored behaviors. Alongside these tools, we study verification methods and the semantics of concurrent languages, connecting practical bug discovery with rigorous guarantees of correctness.

In predictive monitoring, we ask whether we can expose a bug by partitioning a recorded execution into subsequences and concatenating them in a way that preserves program order and which write each read observes. For a fixed number of subsequences and a fixed regular specification, we can do this in constant space. In verification, we study how an independent checker can validate a correctness witness by reasoning about one thread at a time.

## Research directions

- **Memory models and language semantics.** Understanding weak memory and message-passing concurrency, and developing rigorous semantics for concurrent programming languages such as Go.
- **Testing, runtime verification, and predictive analysis.** Finding concurrency bugs through fuzzing and schedule exploration, monitoring correctness conditions such as linearizability, and predicting errors from observed executions.
- **Formal verification.** Developing proof techniques and automated methods for establishing the correctness of concurrent programs and distributed protocols.

## Selected publications

### Predictive analysis and runtime monitoring

- [Parametrizing Reads-From Equivalence for Predictive Monitoring]({{< relref "/publication/2027/2027-farzan-parametrizing-reads-from" >}}). OOPSLA 2027.
- [Fixed Parameter Tractable Linearizability Monitoring]({{< relref "/publication/2026/2026-pldi-lee-fpt-linearizability-monitoring" >}}). PLDI 2026.
- [Instrumentation Optimization for Practical Dynamic Race Detection]({{< relref "/publication/2026/2026-atc-paznikov-instrumentation-optimization" >}}). ATC 2026.
- [Dynamic Race Detection with O(1) Samples]({{< relref "/publication/2026/2026-cacm-zhang-dynamic-race-detection" >}}). CACM 2026.

### Verification and static analysis

- [Validating Concurrent Correctness Witnesses with Ghosts by Thread-Modular Abstract Interpretation]({{< relref "/publication/2027/2027-popl-schwarz-witness-validation" >}}). POPL 2027.
- [Beyond Locks and Thread IDs: Static Data Race Detection Off the Beaten Path]({{< relref "/publication/2026/2026-aplas-bund-beyond-locks" >}}). APLAS 2026.
- [Data Race Detection by Digest-Driven Abstract Interpretation]({{< relref "/publication/2026/2026-vmcai-schwarz-digest-driven-race-detection" >}}). VMCAI 2026.

### Testing and model checking

- [State Space Estimation for DPOR-based Model Checkers]({{< relref "/publication/2026/2026-pldi-balasubramanian-dpor-estimation" >}}). PLDI 2026.
- [The Complexity of Testing Message-Passing Concurrency]({{< relref "/publication/2026/2026-popl-shi-message-passing-consistency" >}}). POPL 2026.
- [Greybox Fuzzing for Concurrency Testing]({{< relref "/publication/2024/Greybox Fuzzing for Concurrency Testing" >}}). ASPLOS 2024.
- [How Hard Is Weak-Memory Testing?]({{< relref "/publication/2024/How Hard Is Weak-Memory Testing%3F" >}}). POPL 2024.

[All projects]({{< relref "/projects" >}})
