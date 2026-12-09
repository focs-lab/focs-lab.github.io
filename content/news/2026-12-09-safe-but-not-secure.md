---
title: "Can a C vulnerability survive translation to safe Rust?"
date: "2026-12-09"
---

In [Safe But Not Secure]({{< relref "publication/2026/2026-li-safe-but-not-secure" >}}), we study 20 known vulnerabilities from OpenSSL, libxml2, PHP, and nginx. We show how two translations can both use only safe Rust and pass the same tests, yet one preserves the original vulnerability and the other eliminates it.
