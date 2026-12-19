---
title: Translation of large-scale software repositories across programming languages
type: project
weight: 30
summary: Translating large codebases from C to safe Rust and checking which behaviors and vulnerabilities survive the translation.
show_date: false
share: false
---

Suppose we translate a C library to safe Rust. The Rust code compiles and passes the library’s test suite. How do we check that it implements the same operations as the C code? If the C library had a known vulnerability, did the translation eliminate it?

Our work on **program skeletons** separates decisions about the structure of the translated program from the task of translating individual fragments. In our work on **source alignment**, we study how to keep track of which parts of the Rust program implement which parts of the C program, even when a translation agent changes how the program represents data.

We also studied 20 vulnerabilities in OpenSSL, libxml2, PHP, and nginx. For each one, we produced two translations written entirely in safe Rust. Both passed the same tests on benign inputs. One preserved the vulnerability and the other eliminated it.

Our [audit of AI-generated memory-safety proofs](/blog/memory-safety-audit/) examines a related question. Do the properties we prove capture the safety guarantees we need?

## Selected publications

- [Towards Source Alignment in Agentic C to Rust Translation]({{< relref "/publication/2027/2027-li-source-alignment" >}}). OOPSLA 2027.
- [Safe But Not Secure: Beware of Vulnerable Translations of Unsafe C to Safe Rust]({{< relref "/publication/2026/2026-li-safe-but-not-secure" >}}). NDSS 2027.
- [Program Skeletons for Automated Program Translation]({{< relref "/publication/2025/Program Skeletons for Automated Program Translation" >}}). PLDI 2025.

[All projects]({{< relref "/projects" >}})
