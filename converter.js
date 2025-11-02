class TranscriptToSRT {
  constructor(options = {}) {
    this.wordsPerSubtitle = options.wordsPerSubtitle || 3;
    this.maxSubtitleDuration = options.maxSubtitleDuration || 3.0;
  }

  convert(jsonData) {
    if (!jsonData || !jsonData.results || !Array.isArray(jsonData.results)) {
      throw new Error('Invalid JSON data: missing results array');
    }

    // Filter only "type": "word" entries, ignore "type": "punctuation"
    const words = jsonData.results.filter(item => item.type === 'word');

    if (words.length === 0) {
      throw new Error('No word entries found in transcript data');
    }

    const subtitles = [];
    let currentIndex = 0;
    let subtitleNumber = 1;

    while (currentIndex < words.length) {
      const subtitle = this.createSubtitle(words, currentIndex, subtitleNumber);
      subtitles.push(subtitle.srtBlock);
      currentIndex = subtitle.nextIndex;
      subtitleNumber++;
    }

    return subtitles.join('\n\n');
  }

  createSubtitle(words, startIndex, number) {
    const subtitleWords = [];
    let totalTime = 0;
    let i = startIndex;
    let endTime = 0;
    let startTime = 0;

    // Group words by wordsPerSubtitle count, but don't exceed maxSubtitleDuration
    while (i < words.length &&
           subtitleWords.length < this.wordsPerSubtitle &&
           (totalTime === 0 || totalTime <= this.maxSubtitleDuration)) {

      const word = words[i];
      const wordText = word.alternatives && word.alternatives[0] ? word.alternatives[0].content : '';

      if (wordText) {
        subtitleWords.push(wordText);
        endTime = word.end_time;

        if (subtitleWords.length === 1) {
          // First word - set start time
          startTime = word.start_time;
        }

        // Calculate duration from first word to current word
        totalTime = word.end_time - words[startIndex].start_time;
      }

      i++;
    }

    // If we exceeded max duration, backtrack to last valid word
    if (totalTime > this.maxSubtitleDuration && subtitleWords.length > 1) {
      subtitleWords.pop();
      i--;
      endTime = words[i - 1].end_time;
    }

    startTime = words[startIndex].start_time;
    const srtBlock = this.formatSRTBlock(number, startTime, endTime, subtitleWords.join(' '));

    return {
      srtBlock,
      nextIndex: i
    };
  }

  formatSRTBlock(number, startTime, endTime, text) {
    const formattedStartTime = this.formatTime(startTime);
    const formattedEndTime = this.formatTime(endTime);

    return `${number}\n${formattedStartTime} --> ${formattedEndTime}\n${text}`;
  }

  formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    const milliseconds = Math.floor((secs % 1) * 1000);
    const wholeSeconds = Math.floor(secs);

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(wholeSeconds).padStart(2, '0')},${String(milliseconds).padStart(3, '0')}`;
  }
}

module.exports = TranscriptToSRT;