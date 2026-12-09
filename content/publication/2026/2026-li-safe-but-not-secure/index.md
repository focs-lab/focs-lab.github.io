{
  "title": "Safe But Not Secure: Beware of Vulnerable Translations of Unsafe C to Safe Rust",
  "authors": [
    "tianyu.li",
    "Ruishi Li",
    "Bo Wang",
    "umang",
    "Prateek Saxena"
  ],
  "date": "2027-03-22",
  "url": "/publication/safe-but-not-secure/",
  "publication_types": [
    "paper-conference"
  ],
  "publication": "Network and Distributed System Security (NDSS) Symposium 2027",
  "publication_short": "NDSS 2027",
  "abstract": "There is growing interest in eliminating memory vulnerabilities in C code by migrating it to 100% safe Rust. LLM-powered agentic frameworks are making such translation mostly automatic. The implicit assumption, however, is that a safe Rust translation eliminates the memory vulnerabilities in C. We show that this assumption can be violated. While safe Rust eliminates vulnerabilities whose exploits depend on the raw memory layout of the C program, the vulnerabilities can survive depending on how the code is structured. Using 20 real-world public vulnerabilities from security-critical C projects (OpenSSL, libxml2, PHP, and nginx), we show both vulnerable (V) and secure (S) translations—all in safe Rust, all passing the same benign tests—that differ in whether the bug survives. We then highlight the threat of a malicious translator. Specifically, we experimentally show that a compromised LLM-powered translator is able to fairly reliably construct vulnerable translations that can bypass the standard safe Rust compiler checks and commodity coding LLM agents acting as a code reviewer. Our results caution against overly trusting the purely agentic approach to facilitating C to safe Rust translation. We further discuss potential approaches to account for the threat.",
  "publishDate": "2026-12-09"
}

Accepted to appear at [NDSS 2027](https://www.ndss-symposium.org/ndss2027/).
