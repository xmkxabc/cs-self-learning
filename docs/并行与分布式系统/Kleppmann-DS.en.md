# University of Cambridge: Distributed Systems (Martin Kleppmann)

## Descriptions

- Offered by: University of Cambridge
- Instructor: Dr. Martin Kleppmann (author of *Designing Data-Intensive Applications*)
- Prerequisites: Basic computer networking and operating systems
- Programming Languages: Language-agnostic (conceptual & algorithmic focus)
- Difficulty: 🌟🌟🌟
- Class Hour: 25–40 hours
- Last Verified: 2026
- Status: Actively Updated / Classic Reference
- Openness: Fully Open (Polished YouTube Lectures + Open PDF Lecture Notes + Exercises)

Jumping straight into [MIT 6.5840 (formerly 6.824)](./MIT6.824.md) can feel overwhelming without a crystal-clear mental model of asynchronous networks, clocks, and consistency semantics. Taught by **Dr. Martin Kleppmann** (author of *DDIA*), this Cambridge undergraduate course offers arguably the clearest theoretical foundation for distributed systems available online.

Core topics covered with remarkable precision:

- **System & Fault Models**: Synchronous vs. asynchronous networks, Two Generals Problem, crash-stop vs. Byzantine faults;
- **Time, Clocks & Ordering**: Physical clock drift, Lamport timestamps, Vector Clocks, and causal broadcast;
- **Replication & Consistency**: Leader-based replication, quorums, linearizability, eventual consistency, and CRDTs;
- **Consensus & Transactions**: Two-Phase Commit (2PC), Raft consensus, and total order broadcast.

**Recommended Path**: Complete this lecture series (and read *DDIA*) to build rock-solid theoretical clarity, then tackle the hands-on Raft/KV labs in [MIT 6.5840](./MIT6.824.md).

## Course Resources

- Course Website (Current Cambridge Offering): <https://www.cl.cam.ac.uk/teaching/current/ConcDisSys/>
- Public Lecture Notes & Materials Archive: <https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/materials.html>
- Recordings: Search `Martin Kleppmann Distributed Systems` on YouTube for the full high-definition lecture playlist
- Companion Book: *Designing Data-Intensive Applications (DDIA)*
