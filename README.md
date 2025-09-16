# SAD CLI Simulation

A Command Line Interface (CLI) tool to simulate a Security Association Database (SAD) for IPSec protocols. This project demonstrates the management of Security Associations (SAs) in an in-memory database.

## Features

- **Add Security Associations**: Create new SAs with ESP or AH protocols
- **List SAs**: View all active Security Associations in a table format
- **Get SA Details**: Retrieve specific SA information by SPI
- **Remove SAs**: Delete Security Associations by SPI
- **Input Validation**: Proper validation for SPI numbers and protocol types
- **Error Handling**: Clear error messages and success feedback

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

Here's a complete example demonstrating all features:

```bash
# Add a new SA for a VPN tunnel
npx ts-node src/index.ts add --spi 101 --dest 203.0.113.55 --proto ESP

# Add another SA for a different connection
npx ts-node src/index.ts add --spi 202 --dest 198.51.100.12 --proto AH

# List all SAs (Note: each command runs independently, so this will show empty)
npx ts-node src/index.ts list

# Get details for a specific SA
npx ts-node src/index.ts get 101

# Remove an SA
npx ts-node src/index.ts remove 202
```

## Project Structure

```
sad-cli-simulation/
├── src/
│   ├── index.ts          # Main CLI entry point
│   ├── models.ts         # Data models and interfaces
│   └── sad-manager.ts    # Core business logic
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

## Technical Details

### Data Models

- **IPSecProtocol**: Enum supporting ESP and AH protocols
- **SecurityAssociation**: Interface defining SA structure with SPI, destination IP, protocol, and cryptographic parameters

### Key Components

- **SADManager**: Manages in-memory storage and operations for Security Associations
- **CLI Commands**: Built using Commander.js for robust command-line interface
- **TypeScript**: Full type safety and modern JavaScript features

### Important Notes

- **In-Memory Storage**: Data is stored in memory and doesn't persist between command executions
- **Auto-Generated Keys**: Encryption and authentication keys are automatically generated for demonstration purposes
- **Validation**: Input validation ensures SPI is numeric and protocol is either ESP or AH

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

## Security Note

This is a simulation tool for educational purposes. In production environments, cryptographic keys should be generated using secure methods and stored safely.
