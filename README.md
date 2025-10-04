# HR Connect

HR Connect is a modern, streamlined applicant tracking and messaging system designed to simplify your hiring workflow. It's built with Next.js, TypeScript, and Tailwind CSS, providing a responsive and intuitive interface for managing candidates.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **AI**: [Genkit](https://firebase.google.com/docs/genkit)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) (version 18 or later) and npm installed on your machine.

### 1. Clone the Repository

First, clone your repository to your local machine. Replace `<your-github-repository-url>` with the actual URL of your GitHub repository.

```bash
git clone <your-github-repository-url>
cd <your-repository-name>
```

### 2. Install Dependencies

Once you are in the project directory, install the necessary dependencies using npm.

```bash
npm install
```

### 3. Set Up Environment Variables

The project requires an environment variable for using Google's Generative AI features.

1.  Create a new file named `.env` in the root of your project directory.
2.  Copy the contents of `.env.example` (if it exists) or add the following line:

```
GEMINI_API_KEY=your_api_key_here
```

3.  Replace `your_api_key_here` with your actual Google AI Gemini API key. You can get one from [Google AI Studio](https://makersuite.google.com/app/apikey).

### 4. Run the Development Server

Now you can run the development server to see the application in action.

```bash
npm run dev
```

The application will start on `http://localhost:9002` by default. Open this URL in your browser to view the app.

You're all set! You now have the project running locally. You can start by exploring the code in the `src` directory.