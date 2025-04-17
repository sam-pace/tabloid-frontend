<h1 align="center">Tabloid</h1> <p align="center">Excel file upload interface for processing and sending access codes via email 📧</p>

## Description 💡 <a name="description"></a>
This is the frontend of the tabloid-api application, responsible for allowing users to upload .xlsx files containing data to be processed. After the upload, the backend processes the data and sends an email with an access code to the recipients specified in the file.  
This code should be used in the Figma plugin.

🔗 [More details here](https://www.figma.com/design/nOXgnoZivlWGOkdqbB93yM/figma-test-api?node-id=0-1&p=f&t=0F1xOYHqpX6q6Lci-0)

## Installation 🛠️ <a name="installation"></a>

````bash
npm install
# or
yarn
````

## Scripts 🚀 <a name="scripts"></a>
- `npm run dev` – Starts the development server.
- `npm run build` – Compiles the project for production.
- `npm run start` – Starts the application in production mode.
- `npm run lint` – Runs the linter to check for code issues.

## Features 🧩 <a name="features"></a>
- Upload of .xlsx files with format validation.
- Integration with the backend for file submission and processing.
- Example spreadsheet available for download.
- Detailed error visualization for the spreadsheet.
- Automatic sending of access codes to the email group `marketing@marche.com.br`.
- Clean and responsive interface.

## Technologies 🧪 <a name="technologies"></a>
- Next.js
- React
- Tailwind CSS
- Fetch – for HTTP requests
- Zod – for file pre-validation
- Husky – to validate commits and fix errors before deployment

## How to Use 📂 <a name="how-to-use"></a>
1. Access http://localhost:3000
2. Upload a valid .xlsx file.
3. Follow the on-screen feedback about the submission status.
4. The email group will receive the access code.

## Deployment 🔄 <a name="deployment"></a>
Deployment is done automatically via GitHub Actions to Google Cloud Platform (GCP) after a valid commit. The workflow operates as follows:

1. Add the modified files:
````bash
git add .
````

2. Commit the changes in the terminal:
````bash
git commit -m "feat: added awesome feature"
````

Husky will run at this point, executing validations and automatic formatters. If there are fixable errors, they will be adjusted automatically.

3. After the commit, the GitHub Action will be triggered, and the deployment will be performed on GCP.
