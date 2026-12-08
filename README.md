\# ClientSphere - Enterprise CRM \& Sales Pipeline



A full-stack, multi-service Enterprise CRM platform featuring lead management, CSV imports, sales pipelines, and AI-driven lead scoring.



\## Architecture

\- \*\*Frontend\*\*: Next.js 14 (App Router), React, Tailwind CSS

\- \*\*Core API\*\*: Node.js, Express, Prisma ORM

\- \*\*Intelligence Service\*\*: Python 3, FastAPI (Lead Scoring)

\- \*\*Database\*\*: PostgreSQL

\- \*\*Containerization\*\*: Docker \& Docker Compose



\## Tech Stack

\- \*\*Frontend\*\*: Next.js, TypeScript, Tailwind CSS

\- \*\*Backend\*\*: Node.js, Express, TypeScript, Zod (Validation), JWT (Auth)

\- \*\*Python Service\*\*: FastAPI, Pydantic

\- \*\*Database\*\*: PostgreSQL 16

\- \*\*Testing\*\*: Jest, Supertest, Pytest



\## Key Features

\- Authentication: Secure JWT-based login and registration.

\- Leads Management: Full CRUD operations for leads.

\- CSV Import: Upload CSV files with automatic duplicate detection.

\- Lead Scoring: Real-time scoring via a Python microservice integration.

\- Companies \& Contacts: Many-to-Many relationships.

\- Sales Pipeline: Kanban board for tracking opportunities across stages.



\## Getting Started



\### Prerequisites

\- Docker and Docker Compose installed on your machine.



\### Installation

1\. Clone the repository:

&#x20;  git clone https://github.com/458458atul/clientsphere.git

&#x20;  cd clientsphere



2\. Create the `.env` file in the root directory and add:

&#x20;  DATABASE\_URL="postgresql://postgres:postgres@db:5432/clientsphere?schema=public"

&#x20;  JWT\_SECRET="your-super-secret-key"



3\. Start the application using Docker Compose:

&#x20;  docker-compose up -d --build



4\. Initialize the database schema:

&#x20;  docker exec -it clientsphere-api-1 npx prisma db push



5\. Access the application:

&#x20;  - Frontend: http://localhost:3000

&#x20;  - Node API: http://localhost:4000

&#x20;  - Python API: http://localhost:8000/docs



\## Running Tests



Node.js Tests:

cd apps/api

npm test



Python Tests:

cd apps/intelligence

venv\\Scripts\\activate

pytest test\_main.py

