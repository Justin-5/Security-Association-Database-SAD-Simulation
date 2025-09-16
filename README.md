# SAD CLI Simulation

A Command Line Interface (CLI) tool to simulate a Security Association Database (SAD) for IPSec protocols. This project demonstrates the management of Security Associations (SAs) with persistent JSON-based storage.

## Features

- **Add Security Associations**: Create new SAs with ESP or AH protocols
- **List SAs**: View all active Security Associations in a table format
- **Get SA Details**: Retrieve specific SA information by SPI
- **Remove SAs**: Delete Security Associations by SPI
- **Persistent Storage**: Data persists between CLI sessions using JSON file storage
- **Automatic Database Loading**: Existing SAs are loaded automatically on startup
- **Input Validation**: Proper validation for SPI numbers and protocol types
- **Error Handling**: Clear error messages and success feedback
- **Async Operations**: Full async/await support for database operations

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

## Example Workflow

Here's a complete example demonstrating all features with persistent storage:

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
│   ├── models.ts         # Data models and interfaces
│   ├── sad-manager.ts    # Core business logic with persistence
│   └── sa-repository.ts  # JSON file-based data persistence layer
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

### Build the Project

```bash
npx tsc
```

### Run Tests

```bash
npm test
```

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

## Security Note

This is a simulation tool for educational purposes. In production environments:

- Cryptographic keys should be generated using secure methods
- Sensitive data should be encrypted at rest
- Access controls should be implemented
- Audit logging should be enabled
