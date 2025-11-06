# Branching Strategy

```mermaid
flowchart TD
    A[main (Prod)] --> B[develop (UAT)]
    A --> C[integration (QA)]
    B --> D[feature/TATA-01]
    B --> E[feature/TATA-02]


