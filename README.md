# AI Startup Hackathon Landing Page

A modern, responsive landing page for the AI Startup Hackathon event, featuring an integrated ElevenLabs ConvAI agent for interactive user engagement.

## Features

- Responsive design that works on all devices
- Interactive workshop flow with animated steps
- Integrated ElevenLabs ConvAI agent for real-time assistance
- Clean, modern UI with smooth animations

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js and npm (for development)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/ai-hackathon-landing.git
   cd ai-hackathon-landing
   ```

2. Open `index.html` in your browser or use a local server:
   ```bash
   npx serve
   ```

## Project Structure

```
ai-hackathon-landing/
├── index.html          # Main HTML file
├── assets/            # Static assets
│   ├── css/           # CSS files
│   ├── js/            # JavaScript files
│   └── images/        # Image assets
├── README.md          # Project documentation
└── .gitignore         # Git ignore file
```

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- JavaScript (ES6+)
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/)
- [ElevenLabs ConvAI](https://elevenlabs.io/) for AI agent integration

## Customization

To customize the ElevenLabs agent, update the agent ID in `index.html`:

```html
<elevenlabs-convai agent-id="YOUR_AGENT_ID"></elevenlabs-convai>
```

## License

This project is open source and available under the [MIT License](LICENSE).
