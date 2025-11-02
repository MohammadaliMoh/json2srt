# Step-by-Step Guide: Subtitle Converter Wizard Service

## Overview
Build a CLI wizard service that converts JSON transcripts to SRT subtitle files. The service prompts users for input and configuration, processes files from the `subtitle/` folder, and outputs results to the same folder.

---

## TASK 1: Project Initialization

### Prompt for Claude Code:
```
Create a new Node.js project for a subtitle converter wizard with the following structure:

Project name: subtitle-converter-wizard
Create these folders:
- subtitle/ (for input JSON and output SRT files)

Create package.json with:
- name: "subtitle-converter-wizard"
- version: "1.0.0"
- main: "wizard.js"
- scripts: { "start": "node wizard.js" }
- dependencies: none (we'll use built-in Node.js modules only)
- engines: node >= 14.0.0

Create a basic README.md explaining:
- What the project does
- How to install (npm install)
- How to run (npm start)
```

### Expected Outcome:
- `package.json` created
- `subtitle/` folder created
- Basic `README.md` created

### Test Command:
```bash
ls -la
cat package.json
```

### Success Criteria:
- ✅ Directory structure exists
- ✅ package.json has correct scripts
- ✅ No errors when running `npm install`

---

## TASK 2: Create Subtitle Converter Module

### Prompt for Claude Code:
```
Create a file `converter.js` that converts JSON transcript to SRT format.

Requirements:
1. Class name: TranscriptToSRT
2. Constructor accepts options: { wordsPerSubtitle, maxSubtitleDuration }
3. Default values:
   - wordsPerSubtitle: 3
   - maxSubtitleDuration: 3.0
4. Method: convert(jsonData) returns SRT string
5. Implementation:
   - Filter only "type": "word" entries from results array
   - Ignore "type": "punctuation" entries
   - Group words by wordsPerSubtitle count
   - Ensure no subtitle exceeds maxSubtitleDuration seconds
   - Format timestamps as HH:MM:SS,mmm (SRT standard)
   - Number subtitles starting from 1

Input JSON structure:
{
  "results": [
    {
      "alternatives": [{ "content": "word" }],
      "start_time": 1.2,
      "end_time": 1.96,
      "type": "word"
    }
  ]
}

Output SRT format:
1
00:00:01,200 --> 00:00:01,960
word

Export the class using module.exports.
```

### Expected Outcome:
- `converter.js` file created
- TranscriptToSRT class implemented
- Properly formats SRT output

### Test Command:
```bash
node -e "
const Converter = require('./converter.js');
const testData = {
  results: [
    { alternatives: [{content: 'Hello'}], start_time: 0.5, end_time: 1.0, type: 'word' },
    { alternatives: [{content: 'world'}], start_time: 1.1, end_time: 1.5, type: 'word' },
    { alternatives: [{content: 'test'}], start_time: 1.6, end_time: 2.0, type: 'word' }
  ]
};
const c = new Converter();
console.log(c.convert(testData));
"
```

### Success Criteria:
- ✅ No errors when running test
- ✅ Output shows properly formatted SRT
- ✅ Subtitles are numbered correctly
- ✅ Timestamps follow HH:MM:SS,mmm format

---

## TASK 3: Create Wizard Interface (Part 1 - Basic Input)

### Prompt for Claude Code:
```
Create `wizard.js` - a CLI wizard interface using Node.js built-in readline module.

Requirements:
1. Import readline and fs modules
2. Create readline interface for user input
3. Display welcome message: "=== Subtitle Converter Wizard ==="
4. Prompt for filename (just the name, no extension):
   - Question: "Enter JSON filename (without .json extension): "
   - Store input as: subtitle/{input}.json
5. After getting filename, close readline and log: "You entered: {filename}"

Do NOT process files yet - just collect input and display it.
Use readline.question() for prompts.
Handle the readline interface properly (create, use, close).
```

### Expected Outcome:
- `wizard.js` file created
- Prompts user for filename
- Displays entered filename

### Test Command:
```bash
echo "test-subtitle" | npm start
```

### Success Criteria:
- ✅ Welcome message displays
- ✅ Prompts for filename
- ✅ Displays entered filename
- ✅ Program exits cleanly

---

## TASK 4: Add Configuration Prompts

### Prompt for Claude Code:
```
Update `wizard.js` to add configuration prompts after filename input.

Add these prompts in sequence:
1. Filename prompt (already exists)
2. "Words per subtitle (default: 3, press Enter for default): "
   - If empty, use 3
   - Convert input to integer
3. "Max subtitle duration in seconds (default: 3.0, press Enter for default): "
   - If empty, use 3.0
   - Convert input to float

After all prompts, display:
"Configuration:
- File: {filename}.json
- Words per subtitle: {value}
- Max duration: {value}s"

Then close readline and exit.

Use async/await pattern or promise chain for sequential prompts.
Create a helper function to wrap readline.question in a Promise.
```

### Expected Outcome:
- Three sequential prompts
- Default values work when Enter is pressed
- Configuration summary displays

### Test Command:
```bash
printf "my-subtitle\n\n\n" | npm start
```

### Success Criteria:
- ✅ All three prompts appear in order
- ✅ Empty inputs use defaults (3 and 3.0)
- ✅ Configuration summary displays correctly
- ✅ Program exits cleanly

---

## TASK 5: Add File Reading and Validation

### Prompt for Claude Code:
```
Update `wizard.js` to add file reading and validation after configuration prompts.

Add these features:
1. Check if subtitle/ folder exists, if not create it with fs.mkdirSync
2. Construct full path: subtitle/{filename}.json
3. Check if file exists using fs.existsSync
4. If file doesn't exist:
   - Log error: "❌ Error: File 'subtitle/{filename}.json' not found"
   - Ask "Convert another file? (y/n): "
   - If 'y', restart wizard from beginning
   - If 'n', exit
5. If file exists:
   - Read file using fs.readFileSync
   - Try to parse JSON
   - If JSON is invalid:
     - Log error: "❌ Error: Invalid JSON format in {filename}.json - {error message}"
     - Ask "Convert another file? (y/n): "
   - If JSON is valid:
     - Log success: "✅ File loaded successfully"
     - Continue (we'll add conversion in next task)

Use try-catch for file operations and JSON parsing.
```

### Expected Outcome:
- Creates subtitle/ folder if missing
- Validates file existence
- Validates JSON format
- Handles errors gracefully

### Test Command:
```bash
# Test 1: Create test file
echo '{"results":[]}' > subtitle/test.json
printf "test\n\n\nn\n" | npm start

# Test 2: Invalid file
printf "nonexistent\nn\n" | npm start
```

### Success Criteria:
- ✅ subtitle/ folder is created automatically
- ✅ Found files show success message
- ✅ Missing files show error message
- ✅ Invalid JSON shows error with message
- ✅ "Convert another" prompt works

---

## TASK 6: Add Conversion Logic

### Prompt for Claude Code:
```
Update `wizard.js` to add conversion logic after successful JSON validation.

Import the converter module at the top:
const TranscriptToSRT = require('./converter.js');

After successful JSON parsing, add:
1. Create converter instance with user configuration:
   - new TranscriptToSRT({ wordsPerSubtitle: X, maxSubtitleDuration: Y })
2. Try to convert JSON to SRT using converter.convert(jsonData)
3. If conversion fails (try-catch):
   - Log error: "❌ Conversion failed: {error message}"
   - Ask "Convert another file? (y/n): "
4. If conversion succeeds:
   - Log: "✅ Conversion successful"
   - Continue (we'll add file saving in next task)

Wrap conversion in try-catch to handle any converter errors.
```

### Expected Outcome:
- Converter is instantiated with user config
- JSON is converted to SRT
- Errors are caught and logged

### Test Command:
```bash
# Create valid test file
cat > subtitle/test.json << 'EOF'
{
  "results": [
    {"alternatives": [{"content": "Ground"}], "start_time": 1.2, "end_time": 1.96, "type": "word"},
    {"alternatives": [{"content": "control"}], "start_time": 1.96, "end_time": 2.88, "type": "word"},
    {"alternatives": [{"content": "to"}], "start_time": 3.08, "end_time": 3.32, "type": "word"}
  ]
}
EOF

printf "test\n\n\nn\n" | npm start
```

### Success Criteria:
- ✅ Conversion runs without errors
- ✅ Success message displays
- ✅ Converter errors are caught and logged

---

## TASK 7: Add File Saving with Timestamp Handling

### Prompt for Claude Code:
```
Update `wizard.js` to save the SRT output after successful conversion.

After conversion succeeds:
1. Construct output filename: subtitle/{filename}.srt
2. Check if output file already exists using fs.existsSync
3. If file exists:
   - Generate timestamp: YYYYMMDD_HHMMSS format
   - New filename: subtitle/{filename}_{timestamp}.srt
   - Log: "⚠️ File exists. Saving as: {filename}_{timestamp}.srt"
4. Save SRT content using fs.writeFileSync
5. Log success: "✅ Saved: {final_filename}"
6. Ask: "Convert another file? (y/n): "
   - If 'y', restart wizard
   - If 'n', log "Goodbye!" and exit

Timestamp format helper:
const timestamp = new Date().toISOString()
  .replace(/[-:]/g, '')
  .replace(/\..+/, '')
  .replace('T', '_')
  .slice(0, 15); // YYYYMMDD_HHMMSS
```

### Expected Outcome:
- SRT files are saved to subtitle/ folder
- Existing files trigger timestamp addition
- "Convert another" loop works

### Test Command:
```bash
# Test 1: First save
printf "test\n\n\nn\n" | npm start
ls subtitle/

# Test 2: Duplicate (should add timestamp)
sleep 2
printf "test\n\n\nn\n" | npm start
ls subtitle/
```

### Success Criteria:
- ✅ First save creates test.srt
- ✅ Second save creates test_YYYYMMDD_HHMMSS.srt
- ✅ Both files exist in subtitle/ folder
- ✅ "Convert another" works correctly
- ✅ Choosing 'n' exits gracefully

---

## TASK 8: Polish and Final Testing

### Prompt for Claude Code:
```
Final polish for `wizard.js`:

1. Add clear formatting:
   - Use console.log('') for blank lines between sections
   - Add separator lines: console.log('─'.repeat(50))
   - Use emojis for status: ✅ ❌ ⚠️ 📝

2. Improve prompts:
   - Use clear labels like "📝 Enter JSON filename"
   - Show defaults clearly: "[default: 3]"

3. Add input validation:
   - If filename is empty, show error and re-prompt
   - If y/n prompt gets invalid input, re-prompt

4. Update README.md with:
   - Complete usage instructions
   - Example workflow
   - Input/output examples

5. Add error handling for:
   - File write permissions
   - Folder creation failures

Test the complete workflow manually and fix any issues.
```

### Expected Outcome:
- Clean, user-friendly interface
- Robust error handling
- Professional output formatting
- Complete documentation

### Test Command:
```bash
# Full workflow test
cat > subtitle/demo.json << 'EOF'
{
  "results": [
    {"alternatives": [{"content": "Hello"}], "start_time": 0.5, "end_time": 1.0, "type": "word"},
    {"alternatives": [{"content": "world"}], "start_time": 1.1, "end_time": 1.5, "type": "word"},
    {"alternatives": [{"content": "this"}], "start_time": 1.6, "end_time": 2.0, "type": "word"},
    {"alternatives": [{"content": "is"}], "start_time": 2.1, "end_time": 2.4, "type": "word"},
    {"alternatives": [{"content": "test"}], "start_time": 2.5, "end_time": 3.0, "type": "word"}
  ]
}
EOF

printf "demo\n2\n2.5\ny\nnonexistent\nn\n" | npm start
ls -la subtitle/
cat subtitle/demo.srt
```

### Success Criteria:
- ✅ Interface is clean and readable
- ✅ All prompts have clear labels
- ✅ Defaults work correctly
- ✅ Error messages are helpful
- ✅ Output files are correct
- ✅ README is complete and accurate
- ✅ Full workflow completes without errors

---

## Final Deliverables Checklist

After completing all tasks, verify:

- [ ] `package.json` with correct scripts
- [ ] `converter.js` - subtitle converter module
- [ ] `wizard.js` - main wizard CLI
- [ ] `subtitle/` folder auto-created
- [ ] `README.md` with complete instructions
- [ ] `npm start` runs the wizard
- [ ] File validation works
- [ ] JSON parsing validation works
- [ ] Conversion works with custom config
- [ ] Timestamp handling for duplicates works
- [ ] "Convert another" loop works
- [ ] Error handling is robust
- [ ] Console output is clean and professional

---

## Usage Example (Expected Final Behavior)

```bash
$ npm start

=== Subtitle Converter Wizard ===
──────────────────────────────────────────────────

📝 Enter JSON filename (without .json extension): my-recording

⚙️ Words per subtitle [default: 3]: 2

⚙️ Max subtitle duration in seconds [default: 3.0]: 

Configuration:
──────────────────────────────────────────────────
  File: my-recording.json
  Words per subtitle: 2
  Max duration: 3.0s
──────────────────────────────────────────────────

✅ File loaded successfully
✅ Conversion successful
✅ Saved: my-recording.srt

Convert another file? (y/n): n

Goodbye! 👋
```

---

## Notes for Claude Code

- **Test after each task** before moving to the next
- **Don't skip tasks** - build incrementally
- **Use built-in Node.js modules only** (no external dependencies)
- **Ask for clarification** if any requirement is unclear
- **Show test outputs** to confirm each step works
- Each task builds on the previous one, so order matters