# Drug Info API

A simple Express.js backend API to serve drug information with filtering and configuration.

## Features

- Load drug data from a JSON file.
- Serve drug data with optional filtering by company.
- Sort drugs by launch date (most recent first).
- Provide column configuration for frontend display.
- CORS enabled for cross-origin requests.

## Requirements

- Node.js v22+
- npm or yarn
- MongoDB (optional, currently not used)

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd <repository-folder>

2. Install dependencies:

npm install

3. Start the backend server:

npm start

Server will run on http://localhost:4000 (or your defined PORT).

4. Test

npm test

API Endpoints
1. Get Table Configuration
GET /api/config


Response:

{
  "columns": [
    { "key": "id", "label": "Id" },
    { "key": "code", "label": "Code" },
    { "key": "name", "label": "Name" },
    { "key": "company", "label": "Company" },
    { "key": "launchDate", "label": "Launch Date" }
  ]
}

2. Get Drug Data
GET /api/drugs


Query Parameters:

company (optional): Filter drugs by company name

Response:

{
  "data": [
    {
      "id": 1,
      "code": "0006-0568",
      "genericName": "vorinostat",
      "brandName": "Zolinza",
      "company": "Merck Sharp & Dohme Corp.",
      "launchDate": "2006-10-06"
    }
  ],
  "companies": [
    "Johnson & Johnson",
    "Merck Sharp & Dohme Corp."
  ]
}

Data is sorted by launchDate descending (latest first).
