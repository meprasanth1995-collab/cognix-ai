
# COGNIX AI — Web Application

The web application is the frontend foundation of COGNIX AI, an expandable AI platform designed to bring multiple intelligence capabilities together.

For the complete project vision, architecture and development roadmap, see the [main COGNIX AI README](../README.md).

---

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Web application framework |
| React | User interface |
| TypeScript | Application development |
| Tailwind CSS | Styling |
| Node.js | JavaScript runtime |
| npm | Package management |

## 2. Prerequisites

Before running the application, install:

- Node.js (compatible with the project's package requirements).
- npm.
- Git (recommended).
- Visual Studio Code (recommended).

Verify your installation:

```bash
node --version
npm --version
```

## 3. Installation

From the repository root, navigate to the web application:

```bash
cd cognix-web
```

Install dependencies:

```bash
npm install
```

## 4. Run Locally

Start the development server:

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

The development server supports automatic refresh when application files change.

## 5. Available Commands

Run these commands from the `cognix-web` directory.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint checks |

Refer to `package.json` for the actual scripts and available commands.

## 6. Project Structure

The current application follows the Next.js App Router structure.

```text
cognix-web/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── ...
│
├── public/
│   └── ...
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs
└── ...
```

Additional components, services and modules will be introduced as implementation progresses.

## 7. Environment Configuration

Future backend and AI integrations may require environment variables.

Guidelines:

- Keep secrets in local environment configuration.
- Use `.env.local` for local development when required.
- Never commit API keys, passwords, private credentials or service account keys.
- Never expose server-side secrets through browser-accessible variables.
- Maintain an `.env.example` file containing placeholder names only when environment variables are introduced.

No production credentials should be placed in source code.

## 8. Application Design Direction

The planned COGNIX AI interface follows these design principles:

- Professional and modern appearance.
- Dark and light themes.
- Neon blue accent: `#00BFFF`.
- Responsive layouts.
- Clear navigation.
- Accessible interaction.
- Consistent component design.
- Refined typography.

The project tagline is:

**One Platform. Multiple Intelligences. Infinite Possibilities.**

## 9. Planned Architecture Integration

The web application is expected to integrate with:

- Firebase Authentication.
- Cloud Firestore.
- Secure server-side application services.
- AI Model and Tool Gateway.
- Intelligence Orchestrator.
- Specialist Intelligence Engines.
- Personal Intelligence Profile.
- Permission and consent services.

These integrations are planned and should not be considered implemented until verified.

## 10. Current Implementation Status

The current application contains an initial frontend prototype.

### Established

- Next.js application.
- TypeScript configuration.
- Tailwind CSS setup.
- Initial homepage.
- Dark and light theme prototype.
- Initial COGNIX AI visual identity.

### Planned

- Authentication screens and Firebase integration.
- Functional conversational AI.
- Backend API integration.
- Conversation persistence.
- Personal Intelligence Profile.
- Specialist intelligence interfaces.
- Settings and account management.
- Proactive intelligence and automation.

## 11. Development Guidelines

When contributing to the application:

1. Keep components modular.
2. Use TypeScript consistently.
3. Follow established project conventions.
4. Validate user input.
5. Handle loading and error states.
6. Protect private information.
7. Avoid committing secrets.
8. Test changes before committing.
9. Update documentation when architecture changes.

## 12. Related Documentation

- [Main COGNIX AI README](../README.md)
- [Architecture Documentation Index](../docs/architecture/README.md)
- [High-Level Architecture](../docs/architecture/01-HIGH-LEVEL-ARCHITECTURE.md)
- [Development Roadmap](../docs/architecture/09-DEVELOPMENT-ROADMAP-AND-IMPLEMENTATION-BACKLOG.md)

---

**COGNIX AI — One Platform. Multiple Intelligences. Infinite Possibilities.**
