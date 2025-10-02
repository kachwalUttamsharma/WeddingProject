# Wedding Website

A beautiful, responsive wedding website built with React, TypeScript, and Vite.

## Features

- **Home Page**: Main landing page with navigation to different events
- **Engagement Page**: Details about the engagement with countdown timer and venue location
- **Wedding Page**: Wedding ceremony details with schedule and venue information
- **Reception Page**: Reception details with timeline and features

## Key Components

### 🏠 Home Page
- Mobile-first design with phone mockup
- Navigation buttons to all events
- Modern gradient background
- Responsive design

### 💍 Engagement Page
- Real-time countdown timer
- Event details and venue information
- Image placeholders for couple photos
- Google Maps integration placeholder
- Navigation between events

### 👰 Wedding Page
- Ceremony schedule timeline
- Detailed event information
- Countdown timer to ceremony
- Venue location with map placeholder
- Navigation between events

### 🎉 Reception Page
- Reception timeline
- Feature cards (dinner, music, cake, photo booth)
- Event details and venue information
- Countdown timer to reception
- Navigation between events

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   \`\`\`bash
   cd wedding-app
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open your browser and visit \`http://localhost:5173\`

### Building for Production

To build the project for production:

\`\`\`bash
npm run build
\`\`\`

The built files will be in the \`dist\` directory.

## Customization

### Updating Event Dates
Edit the date variables in each page component:
- \`EngagementPage.tsx\`: Line 13
- \`WeddingPage.tsx\`: Line 13
- \`ReceptionPage.tsx\`: Line 13

### Adding Real Images
Replace the image placeholders in each page with actual photos by:
1. Adding images to the \`src/assets\` folder
2. Importing them in the component files
3. Replacing the placeholder divs with \`<img>\` tags

### Google Maps Integration
To add real Google Maps:
1. Get a Google Maps API key
2. Install a maps library like \`@googlemaps/react-wrapper\`
3. Replace the map placeholders with actual map components

### Styling
Each page has its own CSS file for easy customization:
- \`HomePage.css\`
- \`EngagementPage.css\`
- \`WeddingPage.css\`
- \`ReceptionPage.css\`

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS3** - Styling with gradients and animations

## Project Structure

\`\`\`
src/
├── pages/
│   ├── HomePage.tsx & HomePage.css
│   ├── EngagementPage.tsx & EngagementPage.css
│   ├── WeddingPage.tsx & WeddingPage.css
│   └── ReceptionPage.tsx & ReceptionPage.css
├── App.tsx
├── App.css
└── main.tsx
\`\`\`

## Features to Add

- Real image uploads
- Google Maps integration
- RSVP form
- Guest list management
- Email notifications
- Photo gallery
- Music playlist
- Gift registry links

## License

This project is open source and available under the MIT License.