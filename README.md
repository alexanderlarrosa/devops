## Branching Strategy

```mermaid
flowchart TD
    A[main (Prod)] --> B[develop (UAT)]
    A --> C[integration (QA)]
    B --> D[feature/TATA-01]
    B --> E[feature/TATA-02]
    C -.->|CI on PR| C
    B -.->|CI on PR| B
    A -.->|protected| A

    style A fill:#2ecc71,stroke:#27ae60,color:#fff
    style B fill:#3498db,stroke:#2980b9,color:#fff
    style C fill:#f39c12,stroke:#e67e22,color:#fff
    style D fill:#9b59b6,stroke:#8e44ad,color:#fff
    style E fill:#9b59b6,stroke:#8e44ad,color:#fff


