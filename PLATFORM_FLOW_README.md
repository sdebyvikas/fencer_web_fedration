# Axeplay Sports Governance Platform — Role Flow & Responsibilities

Ek simple aur concise guide jo platform ke har role aur hierarchy ko explain karta hai.

---

```mermaid
graph TD
    A[Super Admin] --> B[Federation Admin]
    A --> C[State Admin]
    C --> D[DSO - District Sports Officer]
    C --> E[Club Admin - Academy]
    C --> F[School Admin - Grassroots]
    E --> G[Athletes / Archers]
    F --> G[Athletes / Archers]
    B --> H[National Championships & Rankings]
```

---

## 1. 👑 Super Admin (Platform Apex)
**Role:** Platform ka main controller.
- **Kaam:**
  - Sports Catalog create karna (e.g. Archery, Chess, Football).
  - Events/Disciplines define karna (e.g. 70m Recurve, 50m Compound).
  - Nayi Sports Federations register karna.
  - Federation Admins aur State Admins ke login create karna (`/users`).

---

## 2. 🏛️ Federation Admin (National Apex Body)
**Role:** Pure desh me sport ka apex governing council (e.g., *Archery Association of India*).
- **Kaam:**
  - National Tournaments host aur schedule karna (`/tournaments`).
  - National Certified Athletes Registry & Ranking manage karna (`/players`).
  - 36 States ke chapters aur performance monitor karna (`/state-units`).
  - Desh bhar ke Clubs aur Schools ka cross-state read-only view dekhna (`/clubs`, `/schools`).

---

## 3. 📍 State Admin (State Association Chapter)
**Role:** Ek specific state ka association head (e.g., *Maharashtra Archery Association*).
- **Kaam:**
  - State Selection Trials & Fitness Camps lagana (`/camps`).
  - Apne state ke andar Sub-Logins issue karna:
    - **DSO** (District Sports Officers)
    - **Clubs / Academies** affiliate karna
    - **Schools** register karna
  - State squad select karke national championship me bhejna.

---

## 4. 🏢 DSO Admin (District Sports Officer)
**Role:** Government District Sports Office (e.g., *Pune District Sports Office*).
- **Kaam:**
  - District level ke selection trials conduct karna.
  - District ke schools aur grassroots talent ko oversee karna.

---

## 5. 🏹 Club Admin (Training Academy)
**Role:** Private/affiliated sports training academy (e.g., *Dronacharya Archery Academy*).
- **Kaam:**
  - Apni academy ke athletes enroll karna aur batch manage karna.
  - State trials aur tournaments ke liye archers prepare karna.

---

## 6. 🏫 School Admin (Grassroots Talent Pipeline)
**Role:** School sports department / PE Director.
- **Kaam:**
  - Student athletes ka data register karna (`/students`).
  - Medical clearance & parent consent forms collect karna.
  - Inter-school aur DSO trials me bacho ko participate karwana.

---

## 🎯 Quick Hierarchy Summary

| Role | Scope | Key Responsibility | Create/Edit Powers |
| :--- | :--- | :--- | :--- |
| **Super Admin** | Platform-wide | Sports catalog, Federations setup, Admin accounts | Full Platform |
| **Federation Admin** | National (Pan-India) | National tournaments, Athlete registry, 36 State oversight | National Tournaments, Athletes |
| **State Admin** | State Level | Selection camps, Sub-Logins (DSO/Club/School) | Camps, DSOs, Clubs, Schools |
| **DSO Admin** | District Level | District trials, District schools | District Trials |
| **Club Admin** | Academy Level | Academy roster, Coaching batches | Club Athletes |
| **School Admin** | School Level | Student athletes, Medicals, Consent | Student Athletes |
