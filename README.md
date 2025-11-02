# Json2SRT - Subtitle Converter Wizard

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)
[![Dependencies](https://img.shields.io/badge/dependencies-none-brightgreen.svg)](package.json)

> A professional CLI wizard service that converts JSON transcripts to SRT subtitle files with intelligent word grouping and user-friendly interface.

## ✨ Features

- 🎯 **Interactive Wizard Interface** - Step-by-step guided conversion with clear prompts
- 📁 **Automatic File Management** - Smart folder creation and duplicate handling
- ⚙️ **Customizable Configuration** - Adjustable word grouping and timing limits
- 🔄 **Batch Processing** - Convert multiple files in a single session
- ⏰ **Timestamp Protection** - Automatic duplicate naming with precise timestamps
- 🛡️ **Robust Error Handling** - Comprehensive validation and helpful error messages
- 📝 **Professional Output** - Standards-compliant SRT formatting
- 🚀 **Zero Dependencies** - Built with Node.js built-in modules only

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 14.0.0
- **npm** (comes with Node.js)

### Installation

```bash
# Clone or download the project
cd Json2SRT

# Install dependencies (creates project node_modules)
npm install

# Run the wizard
npm start
```

### Basic Usage

```bash
$ npm start

=== Subtitle Converter Wizard ===
──────────────────────────────────────────────────

📝 Enter JSON filename (without .json extension): my-transcript

⚙️ Words per subtitle [default: 3]:

⚙️ Max subtitle duration in seconds [default: 3.0]:

Configuration:
──────────────────────────────────────────────────
  📁 File: my-transcript.json
  🔤 Words per subtitle: 3
  ⏱️ Max duration: 3.0s
──────────────────────────────────────────────────

✅ File loaded successfully
✅ Conversion successful
✅ Saved: my-transcript.srt

Convert another file? (y/n): n

Goodbye! 👋
```

## 📖 Table of Contents

- [Input Format](#-input-format)
- [Output Format](#-output-format)
- [Configuration Options](#-configuration-options)
- [Advanced Usage](#-advanced-usage)
- [File Organization](#-file-organization)
- [Error Handling](#-error-handling)
- [API Documentation](#-api-documentation)
- [Development Guide](#-development-guide)
- [Troubleshooting](#-troubleshooting)
- [FAQ](#-faq)

## 📥 Input Format

JSON files should be placed in the `subtitle/` folder with the following structure:

### Required Schema

```json
{
  "results": [
    {
      "alternatives": [{"content": "word"}],
      "start_time": 1.2,
      "end_time": 1.96,
      "type": "word"
    }
  ]
}
```

### Field Descriptions

| Field | Type | Description |
|-------|------|-------------|
| `results` | Array | Container array for all transcript entries |
| `alternatives` | Array | Array of alternative transcriptions (usually one entry) |
| `content` | String | The actual word text |
| `start_time` | Number | Word start time in seconds (decimal) |
| `end_time` | Number | Word end time in seconds (decimal) |
| `type` | String | Entry type (only `"word"` entries are processed) |

### Example Input Files

**Basic Example (`demo.json`):**
```json
{
  "results": [
    {"alternatives": [{"content": "Hello"}], "start_time": 0.5, "end_time": 1.0, "type": "word"},
    {"alternatives": [{"content": "world"}], "start_time": 1.1, "end_time": 1.5, "type": "word"},
    {"alternatives": [{"content": "this"}], "start_time": 1.6, "end_time": 2.0, "type": "word"},
    {"alternatives": [{"content": "is"}], "start_time": 2.1, "end_time": 2.4, "type": "word"},
    {"alternatives": [{"content": "test"}], "start_time": 2.5, "end_time": 3.0, "type": "word"}
  ]
}
```

**Real-world Example (`interview.json`):**
```json
{
  "results": [
    {"alternatives": [{"content": "Welcome"}], "start_time": 0.0, "end_time": 0.8, "type": "word"},
    {"alternatives": [{"content": "to"}], "start_time": 0.9, "end_time": 1.2, "type": "word"},
    {"alternatives": [{"content": "our"}], "start_time": 1.3, "end_time": 1.7, "type": "word"},
    {"alternatives": [{"content": "podcast"}], "start_time": 1.8, "end_time": 2.5, "type": "word"},
    {"alternatives": [{"content": "today"}], "start_time": 2.6, "end_time": 3.1, "type": "word"}
  ]
}
```

## 📤 Output Format

SRT (SubRip) files are generated with professional formatting and proper timing:

### Standard SRT Structure

```srt
[subtitle number]
[start time] --> [end time]
[subtitle text]
```

### Example Output (`demo.srt`)

```srt
1
00:00:00,500 --> 00:00:01,500
Hello world

2
00:00:01,600 --> 00:00:02,399
this is

3
00:00:02,500 --> 00:00:03,000
test
```

### Timestamp Format

- **Format**: `HH:MM:SS,mmm`
- **Hours**: 00-23 (zero-padded)
- **Minutes**: 00-59 (zero-padded)
- **Seconds**: 00-59 (zero-padded)
- **Milliseconds**: 000-999 (zero-padded)

## ⚙️ Configuration Options

### Available Settings

| Setting | Default | Range | Description |
|---------|---------|-------|-------------|
| **Words per subtitle** | 3 | 1-10 | Number of words to group in each subtitle |
| **Max subtitle duration** | 3.0s | 0.5-10.0s | Maximum time length for each subtitle |

### Configuration Examples

**Fast-paced content (news, sports):**
```bash
Words per subtitle: 2
Max duration: 2.0s
```

**Educational content (lectures, documentaries):**
```bash
Words per subtitle: 5
Max duration: 4.0s
```

**Accessibility-focused (slow reading):**
```bash
Words per subtitle: 2
Max duration: 5.0s
```

## 🎯 Advanced Usage

### Custom Workflows

**Multiple File Conversion:**
```bash
$ npm start
📝 Enter JSON filename: episode1
✅ Conversion successful
Convert another file? (y/n): y
📝 Enter JSON filename: episode2
✅ Conversion successful
Convert another file? (y/n): n
```

**Different Configurations:**
```bash
# Fast subtitles for action scenes
$ npm start
📝 Enter JSON filename: action_scene
⚙️ Words per subtitle [default: 3]: 2
⚙️ Max subtitle duration [default: 3.0]: 1.5

# Detailed subtitles for educational content
$ npm start
📝 Enter JSON filename: lecture
⚙️ Words per subtitle [default: 3]: 4
⚙️ Max subtitle duration [default: 3.0]: 4.0
```

### Batch Processing Script

Create a `batch-convert.js` for automated processing:

```javascript
const fs = require('fs');
const TranscriptToSRT = require('./converter.js');

const files = ['file1', 'file2', 'file3'];
const config = { wordsPerSubtitle: 3, maxSubtitleDuration: 3.0 };

files.forEach(filename => {
  try {
    const jsonData = JSON.parse(fs.readFileSync(`subtitle/${filename}.json`, 'utf8'));
    const converter = new TranscriptToSRT(config);
    const srtContent = converter.convert(jsonData);
    fs.writeFileSync(`subtitle/${filename}.srt`, srtContent);
    console.log(`✅ Converted ${filename}.json → ${filename}.srt`);
  } catch (error) {
    console.log(`❌ Error converting ${filename}: ${error.message}`);
  }
});
```

## 📁 File Organization

### Project Structure

```
Json2SRT/
├── 📄 README.md              # This documentation
├── 📄 package.json           # Project configuration
├── 📄 converter.js           # Core conversion logic
├── 📄 wizard.js              # CLI interface
├── 📁 subtitle/              # Input/output folder
│   ├── 📄 transcript.json    # Input JSON file
│   ├── 📄 transcript.srt     # Generated SRT file
│   ├── 📄 transcript_20251102_143022.srt  # Duplicate with timestamp
│   └── 📄 demo.json          # Example input file
└── 📄 .gitignore             # Git ignore rules
```

### File Naming Convention

- **Input**: `subtitle/{filename}.json`
- **Output**: `subtitle/{filename}.srt`
- **Duplicates**: `subtitle/{filename}_{YYYYMMDD_HHMMSS}.srt`

### Timestamp Format

- **Pattern**: `YYYYMMDD_HHMMSS`
- **Example**: `20251102_143022` (November 2, 2025, 2:30:22 PM)

## 🛡️ Error Handling

### Comprehensive Error Coverage

The wizard provides detailed error messages for:

#### File System Errors
- ❌ Missing JSON files
- ❌ Invalid file permissions
- ❌ Folder creation failures
- ❌ File write errors

#### Data Validation Errors
- ❌ Invalid JSON format
- ❌ Missing required fields
- ❌ Empty transcript data
- ❌ No word entries found

#### Configuration Errors
- ❌ Invalid words-per-subtitle value
- ❌ Invalid max-duration value
- ❌ Empty filename input

#### Conversion Errors
- ❌ Malformed timestamp data
- ❌ Missing word content
- ❌ Invalid time sequences

### Error Recovery

```bash
$ npm start
📝 Enter JSON filename: nonexistent
❌ Error: File 'subtitle/nonexistent.json' not found
Convert another file? (y/n): y

📝 Enter JSON filename: invalid
❌ Error: Invalid JSON format in invalid.json - Unexpected token } in JSON at position 123
Convert another file? (y/n): n

Goodbye! 👋
```

## 📚 API Documentation

### TranscriptToSRT Class

#### Constructor

```javascript
const converter = new TranscriptToSRT(options);
```

**Parameters:**
- `options` (Object, optional): Configuration object
  - `wordsPerSubtitle` (Number, default: 3): Words per subtitle
  - `maxSubtitleDuration` (Number, default: 3.0): Maximum duration in seconds

#### Methods

**convert(jsonData)**
Converts JSON transcript to SRT format.

```javascript
const srtContent = converter.convert(jsonData);
```

**Parameters:**
- `jsonData` (Object): Parsed JSON transcript data

**Returns:**
- `String` - Formatted SRT content

**Throws:**
- `Error` - For invalid data or conversion issues

### Usage Example

```javascript
const TranscriptToSRT = require('./converter.js');

// Create converter with custom settings
const converter = new TranscriptToSRT({
  wordsPerSubtitle: 4,
  maxSubtitleDuration: 2.5
});

// Convert data
const jsonData = {
  results: [
    { alternatives: [{content: "Hello"}], start_time: 0.5, end_time: 1.0, type: "word" },
    { alternatives: [{content: "world"}], start_time: 1.1, end_time: 1.5, type: "word" }
  ]
};

try {
  const srtContent = converter.convert(jsonData);
  console.log(srtContent);
} catch (error) {
  console.error('Conversion failed:', error.message);
}
```

## 🔧 Development Guide

### Project Architecture

The project follows a modular architecture:

```
wizard.js (CLI Interface)
    ↓
converter.js (Core Logic)
    ↓
SRT Output
```

### Conversion Algorithm

1. **Data Filtering**: Extract only `"type": "word"` entries
2. **Word Grouping**: Group words by `wordsPerSubtitle` count
3. **Duration Validation**: Ensure groups don't exceed `maxSubtitleDuration`
4. **Timestamp Formatting**: Convert seconds to SRT timestamp format
5. **Output Generation**: Create properly formatted SRT blocks

### Code Structure

**converter.js:**
```javascript
class TranscriptToSRT {
  constructor(options)          // Initialize configuration
  convert(jsonData)           // Main conversion method
  createSubtitle(words, index) // Create individual subtitle
  formatSRTBlock(...)         // Format SRT block
  formatTime(seconds)         // Convert seconds to timestamp
}
```

**wizard.js:**
```javascript
runWizard()                   // Main wizard flow
processFile(...)              // File processing pipeline
askConvertAnother()           // Continue/exit logic
```

### Testing the Project

```bash
# Test basic functionality
echo "demo\n\n\nn\n" | npm start

# Test with custom settings
echo "demo\n2\n2.0\nn\n" | npm start

# Test error handling
echo "nonexistent\nn\n" | npm start

# Validate SRT output
cat subtitle/demo.srt
```

### Development Setup

```bash
# Clone the project
git clone <repository-url>
cd Json2SRT

# Install (no external dependencies)
npm install

# Run development
npm start

# Test with different inputs
cp your-transcript.json subtitle/
npm start
```

## 🔧 Troubleshooting

### Common Issues and Solutions

#### **Issue**: "File not found" error
```bash
❌ Error: File 'subtitle/myfile.json' not found
```
**Solution**:
- Ensure JSON file is in the `subtitle/` folder
- Check filename spelling (without .json extension)
- Verify file exists with `ls subtitle/`

#### **Issue**: "Invalid JSON format" error
```bash
❌ Error: Invalid JSON format in myfile.json - Unexpected token...
```
**Solution**:
- Validate JSON syntax using online validator
- Check for trailing commas
- Ensure proper quote usage
- Use `cat subtitle/myfile.json` to inspect file

#### **Issue**: Empty or incorrect SRT output
**Solution**:
- Verify JSON contains `"type": "word"` entries
- Check `alternatives[0].content` has actual text
- Ensure `start_time` and `end_time` are valid numbers
- Test with provided `demo.json` file

#### **Issue**: Permission errors
```bash
❌ Error: Could not create subtitle folder
```
**Solution**:
- Check folder permissions: `ls -la`
- Ensure write access: `chmod 755 .`
- Run from appropriate directory

#### **Issue**: Node.js version compatibility
**Solution**:
- Check Node.js version: `node --version`
- Update if needed: `nvm install 16` or higher
- Verify in package.json: `"engines": {"node": ">=14.0.0"}`

### Debug Mode

Add debug logging to `wizard.js`:

```javascript
// Add after line 63
console.log('🔍 Debug: Parsed JSON structure:', JSON.stringify(jsonData, null, 2));

// Add after line 77
console.log('🔍 Debug: Generated SRT content:', srtContent);
```

### Getting Help

1. **Check the logs**: Look for detailed error messages
2. **Validate input**: Ensure JSON format matches requirements
3. **Test with demo**: Try the provided `demo.json` file
4. **Check permissions**: Verify file system access rights

## ❓ FAQ

### **Q: Can I convert files programmatically?**
A: Yes! Use the `TranscriptToSRT` class directly in your Node.js code. See the [API Documentation](#-api-documentation) section.

### **Q: What JSON formats are supported?**
A: The converter expects JSON with a `results` array containing word entries with `alternatives`, `start_time`, `end_time`, and `type` fields. Only entries with `"type": "word"` are processed.

### **Q: How are timestamps calculated?**
A: Timestamps use the start time of the first word and end time of the last word in each subtitle group, formatted as `HH:MM:SS,mmm`.

### **Q: Can I adjust subtitle timing?**
A: Yes! Use the configuration options to set `wordsPerSubtitle` and `maxSubtitleDuration` to control grouping and timing.

### **Q: What happens to duplicate files?**
A: Existing files trigger automatic timestamp addition: `filename_YYYYMMDD_HHMMSS.srt`

### **Q: Are there any external dependencies?**
A: No! The project uses only Node.js built-in modules (`fs`, `readline`).

### **Q: Can I process multiple files at once?**
A: Yes! The wizard offers "Convert another file?" functionality, or create a batch script using the API.

### **Q: What's the maximum file size supported?**
A: Limited by available memory, but typical transcript files (under 10MB) work perfectly.

### **Q: How precise are the timestamps?**
A: Timestamps are formatted to millisecond precision (3 decimal places).

## 🤝 Contributing

### Development Guidelines

1. **Code Style**: Follow existing patterns and indentation
2. **Error Handling**: Maintain comprehensive error coverage
3. **Testing**: Test with various input formats
4. **Documentation**: Update README for new features

### Submitting Changes

1. Fork the repository
2. Create a feature branch
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Node.js built-in modules only
- SRT format follows SubRip standards
- Inspired by transcription workflow needs

---

**Json2SRT** - Making subtitle conversion simple and reliable. 🎬✨

For issues, questions, or contributions, please use the project's issue tracker or contact the maintainers.