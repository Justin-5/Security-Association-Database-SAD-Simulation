# Security Association Database (SAD) Simulation

An interactive educational tool for learning about IPSec Security Association Databases. Features a modern web interface with sidebar navigation, allowing users to explore SAD concepts, understand the project objectives, and interact with a fully functional SAD simulation.

## Overview

This project provides hands-on experience with Security Association Database management through:

- **Educational Content**: Learn what SADs are and why they're essential for network security
- **Interactive Simulation**: Create, view, search, and delete Security Associations
- **Code Examples**: View the actual implementation code with detailed explanations
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Quick Start Guide

```bash
# 1. Install dependencies
npm install

# 2. Start the web server
npm run start:web

# 3. Open your browser
# Navigate to: http://localhost:3000

# 4. Stop the server (when done)
# Press: Ctrl+C
```

## Features

### 🖥️ **CLI Interface**

- **Add Security Associations**: Create new SAs with ESP or AH protocols
- **List SAs**: View all active Security Associations in a table format
- **Get SA Details**: Retrieve specific SA information by SPI
- **Remove SAs**: Delete Security Associations by SPI
- **Input Validation**: Proper validation for SPI numbers and protocol types
- **Error Handling**: Clear error messages and success feedback

### 🌐 **Web Interface**

- **Modern Dashboard**: Beautiful, responsive web interface with dark theme
- **Interactive Operations**: Add, list, search, and remove SAs through web UI
- **Real-time Search**: Filter SAs by SPI, IP address, protocol, or encryption algorithm
- **Custom Modals**: Elegant confirmation dialogs instead of basic alerts
- **Code Education**: Interactive code snippets explaining each function
- **Notifications**: Toast notifications for success/error feedback
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### 🔧 **Core Features**

- **Persistent Storage**: Data persists between sessions using JSON file storage
- **Automatic Database Loading**: Existing SAs are loaded automatically on startup
- **Async Operations**: Full async/await support for database operations
- **Dual Interface**: Choose between CLI or Web interface based on your needs

## Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

To check if you have Node.js and npm installed:

```bash
node --version
npm --version
```

## Quick Start

### 1. Clone or Download the Project

```bash
git clone <your-repository-url>
cd Security-Association-Database-SAD-Simulation
```

Or download and extract the ZIP file, then navigate to the project folder.

### 2. Install Dependencies

Run this command in the project directory:

```bash
npm install
```

This will install all required packages:

- **express** - Web server framework
- **ejs** - Template engine for rendering HTML
- **typescript** - TypeScript compiler
- **ts-node** - TypeScript execution engine
- **commander** - CLI framework
- **@playwright/test** - Testing framework (for running tests)

### 3. Start the Application

**Web Interface (Recommended):**

```bash
npm run start:web
```

Then open your browser and go to: **http://localhost:3000**

**CLI Interface:**

```bash
npm start
```

This will show available CLI commands.

## Using the Web Interface

### Starting the Server

```bash
npm run start:web
```

The server will start at **http://localhost:3000**

You should see:

```
💾 Database loaded successfully.
🚀 Server is running at http://localhost:3000
```

### Navigating the Interface

The web interface features a **sidebar navigation** with three tabs:

#### 📚 Introduction Tab

Learn about Security Association Databases:

- What is a SAD?
- Why SADs are needed for network security
- Key concepts and terminology

#### ℹ️ Project Info Tab

Understand the project:

- Project description and educational focus
- Project aims and learning objectives
- How the simulation helps you learn

#### 🖥️ SAD Simulation Tab

Interactive simulation features:

- **Add Security Association**: Create new SAs with custom parameters
- **List All SAs**: View all stored Security Associations in a table
- **Search SAs**: Filter SAs by SPI, IP address, protocol, or algorithm
- **View Code Functions**: See the actual implementation code
- **Remove SAs**: Delete Security Associations with confirmation

### Stopping the Server

Press `Ctrl+C` in the terminal where the server is running.

## CLI Interface (Alternative)

If you prefer command-line interaction, the CLI supports these commands:

### Add a Security Association

```bash
npx ts-node src/index.ts add --spi 101 --dest 192.168.1.100 --proto ESP
```

### List All Security Associations

```bash
npx ts-node src/index.ts list
```

### Get a Specific Security Association

```bash
npx ts-node src/index.ts get 101
```

### Remove a Security Association

```bash
npx ts-node src/index.ts remove 101
```

### Show Help

```bash
npx ts-node src/index.ts --help
```

## Step-by-Step Tutorial

### Getting Started with the Web Interface

1. **Start the server:**

   ```bash
   npm run start:web
   ```

2. **Open your browser** and navigate to `http://localhost:3000`

3. **Explore the Introduction tab** (default view):

   - Read about what a SAD is
   - Understand why SADs are needed
   - Learn key concepts

4. **Check out the Project Info tab**:

   - Understand the educational goals
   - See what you'll learn from this simulation

5. **Switch to the SAD Simulation tab** to interact with the system:

### Working with Security Associations

**Add a Security Association:**

1. Click "Add Security Association" button
2. Fill in the form:
   - **SPI**: Enter a unique number (e.g., 101)
   - **Destination IP**: Enter an IP address (e.g., 192.168.1.100)
   - **Protocol**: Select ESP or AH
3. Click "Create Security Association"
4. See success notification

**View All Security Associations:**

1. Click "List All SAs" button
2. Browse the table showing all SAs with details:
   - SPI, Destination IP, Protocol
   - Encryption algorithm and key
   - Authentication algorithm and key

**Search for Specific SAs:**

1. Click "Search SAs" button
2. Enter search criteria (SPI, IP, algorithm)
3. Filter by protocol (ESP, AH, or All)
4. Results update in real-time

**Remove a Security Association:**

1. In the SA list, click "Remove" button next to any SA
2. Review the SA details in the confirmation modal
3. Click "Yes, Delete SA" to confirm
4. See success notification

**View Implementation Code:**

1. Click "View Code Functions" button
2. Browse through different function implementations
3. Read detailed code explanations

## Project Structure

```
Security-Association-Database-SAD-Simulation/
├── src/                      # Source code
│   ├── index.ts              # CLI entry point
│   ├── server.ts             # Web server (Express.js)
│   ├── models.ts             # Data models and interfaces
│   ├── sad-manager.ts        # Business logic for SAD operations
│   └── sa-repository.ts      # Data persistence layer (JSON)
├── views/                    # Web interface templates
│   └── index.ejs             # Main web page with sidebar navigation
├── tests/                    # Automated tests
│   ├── tab-navigation.spec.ts
│   ├── sad-simulation-functionality.spec.ts
│   ├── visual-consistency.spec.ts
│   └── responsive-design.spec.ts
├── public/                   # Static assets (empty, for future use)
├── node_modules/             # Installed dependencies (auto-generated)
├── package.json              # Project configuration and dependencies
├── package-lock.json         # Dependency lock file
├── tsconfig.json             # TypeScript configuration
├── playwright.config.ts      # Test configuration
├── sad.json                  # Database file (auto-created)
└── README.md                 # This file
```

## Technologies Used

### Backend

- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web server framework
- **EJS** - Template engine for HTML rendering

### Frontend

- **Bootstrap 5** - CSS framework for responsive design
- **Font Awesome 6** - Icon library
- **Custom CSS** - Dark theme with gradients and animations
- **Vanilla JavaScript** - Tab navigation and interactivity

### Testing

- **Playwright** - End-to-end testing framework

### Data Storage

- **JSON File** - Simple, human-readable persistence (`sad.json`)

## Key Features

### Responsive Design

- Works on desktop, tablet, and mobile devices
- Sidebar adapts to screen size
- Touch-friendly interface on mobile

### Educational Content

- Introduction to SAD concepts
- Project objectives and learning goals
- Interactive code examples with explanations

### Persistent Storage

- Data saved automatically to `sad.json`
- Survives server restarts
- Easy to backup and restore

### User-Friendly Interface

- Modern dark theme
- Smooth animations and transitions
- Clear visual feedback
- Confirmation dialogs for destructive actions

## Available Commands

### Running the Application

```bash
# Start web interface (recommended)
npm run start:web

# Start CLI interface
npm start
```

### Testing

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Run tests in headed mode (see browser)
npm run test:headed
```

### Development

```bash
# Compile TypeScript
npx tsc

# Run TypeScript directly
npx ts-node src/server.ts
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License

## Data Storage

The application stores Security Associations in a `sad.json` file in the project root.

### Database File Characteristics:

- **Auto-created**: Generated automatically on first use
- **Human-readable**: JSON format with 2-space indentation
- **Portable**: Easy to backup, share, or migrate
- **Recoverable**: If deleted, starts with empty database

### Example Database Content:

```json
[
  [
    101,
    {
      "spi": 101,
      "destinationIP": "192.168.1.100",
      "protocol": "ESP",
      "encryptionAlgorithm": "AES-256-CBC",
      "encryptionKey": "enc-key-abc123",
      "authenticationAlgorithm": "HMAC-SHA256",
      "authenticationKey": "auth-key-def456"
    }
  ]
]
```

## Troubleshooting

### Port Already in Use

If you see an error that port 3000 is already in use:

**Option 1:** Stop the other application using port 3000

**Option 2:** Change the port in `src/server.ts`:

```typescript
const PORT = 3001; // Change from 3000 to 3001
```

### Dependencies Not Installing

If `npm install` fails:

1. Make sure you have Node.js 16 or higher:

   ```bash
   node --version
   ```

2. Clear npm cache and try again:

   ```bash
   npm cache clean --force
   npm install
   ```

3. Delete `node_modules` and `package-lock.json`, then reinstall:
   ```bash
   rm -rf node_modules package-lock.json  # On Windows: rmdir /s node_modules & del package-lock.json
   npm install
   ```

### TypeScript Errors

If you see TypeScript compilation errors:

```bash
npx tsc --noEmit
```

This will show any type errors without generating files.

### Database Issues

If the database seems corrupted:

1. Stop the server
2. Delete `sad.json`
3. Restart the server (a new empty database will be created)

## Learning Objectives

By using this simulation, you will:

1. **Understand SAD Concepts**: Learn what Security Association Databases are and their role in IPSec
2. **Explore SA Parameters**: See what information is stored in each Security Association
3. **Practice CRUD Operations**: Create, Read, Update, and Delete Security Associations
4. **View Implementation Code**: Understand how SAD operations are implemented in TypeScript
5. **Experience Full-Stack Development**: See how frontend and backend work together

## Who Is This For?

- **Students** learning network security and cryptography
- **Developers** interested in VPN and IPSec implementations
- **Educators** teaching network security concepts
- **Anyone** curious about how secure network communications work

## Important Notes

### Educational Purpose

This is a **learning tool**, not a production security system. It uses:

- Simplified cryptographic implementations
- JSON file storage (not production-grade)
- Auto-generated keys for demonstration

### Production Considerations

In real-world systems:

- Use proper cryptographic libraries
- Implement secure key generation and storage
- Use encrypted databases
- Add authentication and authorization
- Enable audit logging
- Use HTTPS for web interfaces

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

ISC License - See LICENSE file for details

## Support

If you encounter issues or have questions:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review the code comments in the source files
3. Open an issue on the repository

## Acknowledgments

This project was created as an educational tool to help students and professionals understand Security Association Database concepts in a hands-on, interactive way.
