# Create your project folder and cd into it
mkdir my-new-project
cd my-new-project

# Initialize AAOS (copies all 6 files + creates local memory logs)
aaos

# Or initialize with verbose output showing file sizes
aaos --verbose

# Or point it at any directory
aaos ./path/to/project


aaos --help      # Show usage
aaos --list      # List all 6 AAOS files
aaos --check     # Check if AAOS is already initialized
aaos --force     # Re-initialize (overwrite existing)





#Any Machine : Globally 
# 1. Get the file (download, email, USB, whatever): aaos-init.js 
# 2. Put it in your project folder
# 3. Run it:

node aaos-init.js              # Current directory
node aaos-init.js ./my-app     # Specific directory
node aaos-init.js --verbose    # Show file sizes
node aaos-init.js --force      # Overwrite existing
node aaos-init.js --help       # Show all options
