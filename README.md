# iPlusTV — Website Revamp

A modern, responsive website for **iPlusTV**, built with [Next.js](https://nextjs.org/) 16, React 19, and Tailwind CSS 4.

## Pages

| Route | Description |
|---|---|
| `/` | Home |
| `/about` | About iPlusTV |
| `/programs` | Programs listing |
| `/schedule` | Broadcast schedule |
| `/videos` | Video library |
| `/shortclips` | Short clips |
| `/speakers` | Speakers |
| `/gallery` | Photo gallery |
| `/promos` | Promotions |
| `/testimonial` | Testimonials |
| `/subscribe` | Subscription plans |
| `/contact` | Contact form |
| `/support` | Support |
| `/privacy` | Privacy policy |
| `/terms-of-use` | Terms of use |
| `/refund-policy` | Refund policy |

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Components**: Headless UI
- **Video**: react-player
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3003](http://localhost:3003) in your browser.

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── app/            # Next.js App Router pages
│   ├── about/
│   ├── contact/
│   ├── gallery/
│   ├── programs/
│   ├── schedule/
│   ├── subscribe/
│   ├── videos/
│   └── ...
├── components/     # Shared React components
└── lib/            # Utility functions and helpers
public/             # Static assets (images, icons, QR codes)
```

## License

All rights reserved © iPlusTV
