# MediCare microservice architecture

The backend is organized by business capability. Each service owns its data and exposes a private REST API; the frontend should call an API gateway rather than reaching into another service's database.

| Service | Responsibility |
| --- | --- |
| `auth-service` | Login, registration, JWT, role/permission policy |
| `appointment-service` | Booking, availability, appointment status |
| `billing-service` | Invoices, payment status, receipts |
| `doctor-service` | Doctor profiles, medicines, lab-test catalog, EMR, prescriptions |
| `notification-service` | Email notification queue and delivery status |
| `patient-service` | Patient profiles, patient-owned records and reports |

`medicare-api` is the current compatibility gateway and file-backed reference implementation. New deployments can move routes from it into the service folders incrementally without changing the frontend contract.
