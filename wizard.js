const readline = require('readline');
const fs = require('fs');
const TranscriptToSRT = require('./converter.js');

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to ask user if they want to convert another file
function askConvertAnother() {
  console.log(''); // Add blank line for spacing

  function askAgain() {
    rl.question('Convert another file? (y/n): ', (answer) => {
      const normalizedAnswer = answer.toLowerCase().trim();

      if (normalizedAnswer === 'y' || normalizedAnswer === 'yes') {
        console.log(''); // Add blank line before restart
        runWizard();
      } else if (normalizedAnswer === 'n' || normalizedAnswer === 'no') {
        console.log('Goodbye! 👋');
        rl.close();
      } else {
        console.log('⚠️ Please enter "y" or "n"');
        askAgain();
      }
    });
  }

  askAgain();
}

// Function to process the file after configuration
function processFile(filename, wordsPerSubtitle, maxSubtitleDuration) {
  // 1. Check if subtitle/ folder exists, if not create it
  try {
    if (!fs.existsSync('./subtitle')) {
      fs.mkdirSync('./subtitle', { recursive: true });
      console.log('📁 Created subtitle folder');
    }
  } catch (error) {
    console.log('❌ Error: Could not create subtitle folder');
    console.log('   Details:', error.message);
    askConvertAnother();
    return;
  }

  // 2. Construct full path: subtitle/{filename}.json
  const filePath = `subtitle/${filename}.json`;

  // 3. Check if file exists
  if (!fs.existsSync(filePath)) {
    console.log(`❌ Error: File 'subtitle/${filename}.json' not found`);
    askConvertAnother();
    return;
  }

  // 4. Read file and try to parse JSON
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const jsonData = JSON.parse(fileContent);

    // 5. If JSON is valid, log success and continue
    console.log('✅ File loaded successfully');

    // 6. Add conversion logic
    try {
      // Create converter instance with user configuration
      const converter = new TranscriptToSRT({
        wordsPerSubtitle: wordsPerSubtitle,
        maxSubtitleDuration: maxSubtitleDuration
      });

      // Convert JSON to SRT
      const srtContent = converter.convert(jsonData);

      // Log success
      console.log('✅ Conversion successful');

      // 7. Add file saving logic
      try {
        // Construct output filename: subtitle/{filename}.srt
        let outputFilename = `subtitle/${filename}.srt`;
        let finalFilename = `${filename}.srt`;

        // Check if output file already exists
        if (fs.existsSync(outputFilename)) {
          // Generate timestamp: YYYYMMDD_HHMMSS format
          const timestamp = new Date().toISOString()
            .replace(/[-:]/g, '')
            .replace(/\..+/, '')
            .replace('T', '_')
            .slice(0, 15); // YYYYMMDD_HHMMSS

          // New filename: subtitle/{filename}_{timestamp}.srt
          outputFilename = `subtitle/${filename}_${timestamp}.srt`;
          finalFilename = `${filename}_${timestamp}.srt`;

          // Log warning about file exists
          console.log(`⚠️ File exists. Saving as: ${finalFilename}`);
        }

        // Save SRT content using fs.writeFileSync
        try {
          fs.writeFileSync(outputFilename, srtContent, 'utf8');
          // Log success
          console.log(`✅ Saved: ${finalFilename}`);
        } catch (writeError) {
          console.log('❌ Error: Could not save file');
          console.log('   File:', outputFilename);
          console.log('   Details:', writeError.message);
          askConvertAnother();
          return;
        }

        // Ask: "Convert another file? (y/n): "
        askConvertAnother();

      } catch (saveError) {
        console.log('❌ Error during file preparation');
        console.log('   Details:', saveError.message);
        askConvertAnother();
      }

    } catch (conversionError) {
      // If conversion fails, log error and ask to convert another file
      console.log(`❌ Conversion failed: ${conversionError.message}`);
      askConvertAnother();
    }

  } catch (error) {
    if (error instanceof SyntaxError) {
      console.log(`❌ Error: Invalid JSON format in ${filename}.json - ${error.message}`);
    } else {
      console.log(`❌ Error reading file ${filename}.json - ${error.message}`);
    }
    askConvertAnother();
  }
}

// Main wizard function using callback pattern
function runWizard() {
  // Display welcome message with formatting
  console.log('=== Subtitle Converter Wizard ===');
  console.log('─'.repeat(50));

  // 1. Prompt for filename
  rl.question('📝 Enter JSON filename (without .json extension): ', (filename) => {
    if (!filename || filename.trim() === '') {
      console.log('❌ Error: Filename cannot be empty');
      console.log('');
      runWizard();
      return;
    }

    console.log(''); // Add spacing

    // 2. Prompt for words per subtitle
    rl.question('⚙️ Words per subtitle [default: 3]: ', (wordsPerSubtitleInput) => {
      const wordsPerSubtitle = wordsPerSubtitleInput.trim() === '' ? 3 : parseInt(wordsPerSubtitleInput, 10);

      if (isNaN(wordsPerSubtitle) || wordsPerSubtitle < 1) {
        console.log('❌ Error: Words per subtitle must be a positive number');
        console.log('');
        runWizard();
        return;
      }

      console.log(''); // Add spacing

      // 3. Prompt for max subtitle duration
      rl.question('⚙️ Max subtitle duration in seconds [default: 3.0]: ', (maxDurationInput) => {
        const maxSubtitleDuration = maxDurationInput.trim() === '' ? 3.0 : parseFloat(maxDurationInput);

        if (isNaN(maxSubtitleDuration) || maxSubtitleDuration <= 0) {
          console.log('❌ Error: Max duration must be a positive number');
          console.log('');
          runWizard();
          return;
        }

        // Display configuration summary with formatting
        console.log('');
        console.log('Configuration:');
        console.log('─'.repeat(50));
        console.log(`  📁 File: ${filename}.json`);
        console.log(`  🔤 Words per subtitle: ${wordsPerSubtitle}`);
        console.log(`  ⏱️ Max duration: ${maxSubtitleDuration}s`);
        console.log('─'.repeat(50));

        // Process the file
        processFile(filename, wordsPerSubtitle, maxSubtitleDuration);
      });
    });
  });
}

// Run the wizard
runWizard();