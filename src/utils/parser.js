// src/utils/parser.js

/**
 * Parses the AI-generated response string to extract HTML, CSS, and JS code blocks.
 * @param {string} response The raw text response from the AI.
 * @returns {object} An object containing the extracted code.
 */
export const parseCodeBlocks = (response) => {
    const htmlMatch = response.match(/```html\n([\s\S]*?)\n```/);
    const cssMatch = response.match(/```css\n([\s\S]*?)\n```/);
    const jsMatch = response.match(/```javascript\n([\s\S]*?)\n```/);
  
    return {
      html: htmlMatch ? htmlMatch[1].trim() : '',
      css: cssMatch ? cssMatch[1].trim() : '',
      js: jsMatch ? jsMatch[1].trim() : '',
    };
  };