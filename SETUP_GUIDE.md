# Setup Guide - SAD Simulation

## For First-Time Users

This guide will help you get the SAD Simulation running on your computer.

### Step 1: Check Prerequisites

Make sure you have Node.js installed:

```bash
node --version
```

You should see something like `v16.0.0` or higher. If not, download Node.js from: https://nodejs.org/

### Step 2: Get the Project

Download or clone this project to your computer.

### Step 3: Open Terminal/Command Prompt

Navigate to the project folder:

```bash
cd Security-Association-Database-SAD-Simulation
```

### Step 4: Install Dependencies

Run this command (only needed once):

```bash
npm install
```

This will download all required packages. It may take a few minutes.

### Step 5: Start the Application

```bash
npm run start:web
```

You should see:

```
💾 Database loaded successfully.
🚀 Server is running at http://localhost:3000
```

### Step 6: Open Your Browser

Go to: **http://localhost:3000**

You should see the SAD Simulation interface with three tabs:

- Introduction
- Project Info
- SAD Simulation

### Step 7: Explore the Application

1. Read the Introduction tab to learn about SADs
2. Check the Project Info tab to understand the goals
3. Switch to SAD Simulation tab to interact with the system

### Step 8: Stop the Server

When you're done, press `Ctrl+C` in the terminal to stop the server.

## Next Time You Use It

You only need to run:

```bash
npm run start:web
```

Then open http://localhost:3000 in your browser.

## Common Issues

### "npm: command not found"

- You need to install Node.js first
- Download from: https://nodejs.org/

### "Port 3000 is already in use"

- Another application is using port 3000
- Stop that application or change the port in `src/server.ts`

### "Cannot find module"

- Run `npm install` again
- Make sure you're in the correct directory

## Getting Help

If you encounter problems:

1. Check the main README.md file
2. Look at the Troubleshooting section
3. Make sure all dependencies are installed

## What Gets Installed

When you run `npm install`, these packages are installed:

- **express** - Web server
- **ejs** - Template engine
- **typescript** - TypeScript compiler
- **ts-node** - Run TypeScript directly
- **commander** - CLI framework
- **@playwright/test** - Testing framework

Total size: ~200MB (includes all dependencies)

## System Requirements

- **Operating System**: Windows, macOS, or Linux
- **Node.js**: Version 16 or higher
- **RAM**: 512MB minimum
- **Disk Space**: 300MB for project and dependencies
- **Browser**: Chrome, Firefox, Safari, or Edge (modern versions)

## File Structure After Installation

```
Security-Association-Database-SAD-Simulation/
├── node_modules/        # Installed packages (auto-generated)
├── src/                 # Source code
├── views/               # Web interface
├── tests/               # Test files
├── package.json         # Project configuration
├── sad.json            # Database (created after first use)
└── README.md           # Main documentation
```

## Running Tests (Optional)

If you want to run the automated tests:

```bash
npm test
```

This will test:

- Tab navigation
- SAD simulation functionality
- Visual consistency
- Responsive design

## Development Mode (Optional)

If you want to modify the code:

1. Make your changes in the `src/` or `views/` folders
2. Stop the server (Ctrl+C)
3. Restart the server (`npm run start:web`)
4. Refresh your browser

TypeScript files are compiled automatically when you run the server.

## Uninstalling

To remove the project:

1. Stop the server (Ctrl+C)
2. Delete the entire project folder

To remove Node.js (if needed):

- Windows: Use "Add or Remove Programs"
- macOS: Use the Node.js uninstaller
- Linux: Use your package manager

## Additional Resources

- **Node.js Documentation**: https://nodejs.org/docs/
- **Express.js Guide**: https://expressjs.com/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/

## Support

For questions or issues:

1. Read the main README.md
2. Check the Troubleshooting section
3. Review the code comments in source files
