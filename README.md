# SAD Simulation - CLI & Web Interface

A comprehensive Security Association Database (SAD) simulation for IPSec protocols, featuring both Command Line Interface (CLI) and modern Web Interface options. This project demonstrates the management of Security Associations (SAs) with persistent JSON-based storage and educational code explanations.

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

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

## Installation

1. **Clone the repository**:

   ```bash
   git clone <your-repository-url>
   cd sad-cli-simulation
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Usage

You can use this application in two ways:

### 🌐 **Web Interface (Recommended)**

Start the web server:

```bash
npm run start:web
```

Then open your browser and navigate to: **http://localhost:3000**

**Web Interface Features:**

- **Dashboard**: Overview of the SAD system with educational content
- **Add SAs**: User-friendly form with input validation and helpful hints
- **List SAs**: Interactive table that appears on-demand with detailed SA information
- **Search SAs**: Real-time search with protocol filtering (ESP/AH/All)
- **Remove SAs**: Custom confirmation modal with SA details before deletion
- **Code Examples**: Interactive tabs showing implementation details for each function

**To stop the web server:** Press `Ctrl+C` in the terminal

### 💻 **CLI Interface**

The CLI supports the following commands:

### Add a Security Association

```bash
npx ts-node src/index.ts add --spi <number> --dest <ip-address> --proto <ESP|AH>
```

**Example**:

```bash
npx ts-node src/index.ts add --spi 101 --dest 203.0.113.55 --proto ESP
```

### List All Security Associations

```bash
npx ts-node src/index.ts list
```

### Get a Specific Security Association

```bash
npx ts-node src/index.ts get <spi>
```

**Example**:

```bash
npx ts-node src/index.ts get 101
```

### Remove a Security Association

```bash
npx ts-node src/index.ts remove <spi>
```

**Example**:

```bash
npx ts-node src/index.ts remove 101
```

### Help

```bash
npx ts-node src/index.ts --help
```

## Example Workflows

### 🌐 **Web Interface Workflow**

1. **Start the web server:**

   ```bash
   npm run start:web
   ```

2. **Open your browser** and go to `http://localhost:3000`

3. **Add a Security Association:**

   - Click "Add Security Association"
   - Fill in SPI (e.g., 101), Destination IP (e.g., 203.0.113.55), and Protocol (ESP/AH)
   - Click "Create Security Association"

4. **View all SAs:**

   - Click "List All SAs" to see the interactive table
   - View detailed information including encryption algorithms and keys

5. **Search for specific SAs:**

   - Click "Search SAs"
   - Enter search criteria or use protocol filters
   - Results update in real-time as you type

6. **Remove an SA:**

   - Click the "Remove" button next to any SA
   - Review SA details in the custom confirmation modal
   - Confirm deletion

7. **Learn the code:**
   - Click "View Code Functions" to see detailed explanations
   - Browse through Add, List, Remove, and Search function implementations

### 💻 **CLI Workflow**

Here's a complete example demonstrating all CLI features:

```bash
# Add a new SA for a VPN tunnel
npx ts-node src/index.ts add --spi 101 --dest 203.0.113.55 --proto ESP
# Output: 💾 Database loaded successfully.
#         ✅ Success: SA with SPI 101 has been created and saved.

# Add another SA for a different connection
npx ts-node src/index.ts add --spi 202 --dest 198.51.100.12 --proto AH
# Output: 💾 Database loaded successfully.
#         ✅ Success: SA with SPI 202 has been created and saved.

# List all SAs (now shows persistent data!)
npx ts-node src/index.ts list
# Output: 💾 Database loaded successfully.
#         [Table showing both SAs with all details]

# Get details for a specific SA
npx ts-node src/index.ts get 101
# Output: 💾 Database loaded successfully.
#         ✅ SA Found: [Full SA details]

# Remove an SA
npx ts-node src/index.ts remove 202
# Output: 💾 Database loaded successfully.
#         ✅ Success: SA with SPI 202 has been deleted and saved.

# Verify removal - list again
npx ts-node src/index.ts list
# Output: 💾 Database loaded successfully.
#         [Table showing only SA 101]
```

## Project Structure

```
sad-cli-simulation/
├── src/
│   ├── index.ts          # Main CLI entry point with async initialization
│   ├── server.ts         # Express web server with REST API endpoints
│   ├── models.ts         # Data models and interfaces
│   ├── sad-manager.ts    # Core business logic with persistence
│   └── sa-repository.ts  # JSON file-based data persistence layer
├── views/
│   └── index.ejs         # Web interface template with interactive dashboard
├── public/               # Static assets directory (CSS, JS, images)
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── sad.json             # Auto-generated database file (created after first use)
└── README.md            # This file
```

## Technical Details

### Data Models

- **IPSecProtocol**: Enum supporting ESP and AH protocols
- **SecurityAssociation**: Interface defining SA structure with SPI, destination IP, protocol, and cryptographic parameters

### Key Components

- **SADManager**: Manages Security Associations with persistent storage capabilities
- **SARepository**: Handles JSON file-based persistence with async operations
- **CLI Commands**: Built using Commander.js with full async/await support
- **Web Server**: Express.js server with REST API endpoints and EJS templating
- **Interactive UI**: Modern web interface with Bootstrap 5, Font Awesome icons, and custom CSS
- **TypeScript**: Full type safety and modern JavaScript features

### Storage & Persistence

- **JSON Database**: Data is stored in `sad.json` file in the project root
- **Automatic Loading**: Database is loaded automatically when the application starts
- **Automatic Saving**: Changes are automatically saved after create/delete operations
- **Data Format**: SAs are stored as JSON array of [SPI, SecurityAssociation] pairs for efficient Map serialization

### Important Notes

- **Persistent Storage**: Data persists between command executions via JSON file
- **Auto-Generated Keys**: Encryption and authentication keys are automatically generated for demonstration purposes
- **Validation**: Input validation ensures SPI is numeric and protocol is either ESP or AH
- **Async Operations**: All database operations are asynchronous for better performance
- **Error Handling**: Graceful handling of missing database files (starts with empty database)

## Development

### Available Scripts

```bash
# Start the web interface (recommended)
npm run start:web

# Start the CLI interface
npm run start

# Build the TypeScript project
npx tsc

# Run tests
npm test
```

### Web Interface Screenshots

The web interface includes:

- **Modern Dashboard** with gradient backgrounds and smooth animations
- **Interactive Code Tabs** showing implementation details
- **Real-time Search** with protocol filtering
- **Custom Confirmation Modals** for SA removal
- **Responsive Design** that works on all devices
- **Toast Notifications** for user feedback

### Lint and Format

The project uses TypeScript strict mode for enhanced type safety.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License

## Database File

The application creates a `sad.json` file in the project root to store Security Associations. This file:

- **Auto-created**: Generated automatically on first SA creation
- **Human-readable**: JSON format with pretty formatting (2-space indentation)
- **Portable**: Can be backed up, shared, or migrated easily
- **Recoverable**: If deleted, application starts with empty database

### Example Database Content:

```json
[
  [
    101,
    {
      "spi": 101,
      "destinationIP": "203.0.113.55",
      "protocol": "ESP",
      "encryptionAlgorithm": "AES-256-CBC",
      "encryptionKey": "enc-key-abc123",
      "authenticationAlgorithm": "HMAC-SHA256",
      "authenticationKey": "auth-key-def456"
    }
  ]
]
```

## Educational Value

This project serves as an excellent learning tool for:

- **Network Security Students**: Understanding IPSec SA management concepts
- **Developers**: Learning full-stack development with Node.js, Express, and modern web technologies
- **System Administrators**: Grasping VPN and network security fundamentals
- **Educators**: Teaching network security concepts with hands-on examples

### Code Learning Features

The web interface includes detailed explanations of:

- **Add Function**: SA creation with validation and key generation
- **List Function**: Data retrieval and display formatting
- **Remove Function**: Safe deletion with confirmation
- **Search Function**: Real-time filtering and query processing
- **Persistence Layer**: JSON file storage and data management
- **Web Server Setup**: Express.js configuration and routing

## Security Note

This is a simulation tool for educational purposes. In production environments:

- Cryptographic keys should be generated using secure methods
- Sensitive data should be encrypted at rest
- Access controls should be implemented
- Audit logging should be enabled
- HTTPS should be used for web interfaces
- Input sanitization should be enhanced
