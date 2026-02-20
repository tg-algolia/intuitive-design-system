# AI-Enhanced Search Guide

This enhanced version adds intelligent autocomplete with AI-powered answers, similar to Algolia's DocSearch playground.

## 🆕 What's New

### AI-Powered Features

1. **🤖 AI Answers**
   - Get instant answers to questions
   - Contextual responses based on your query
   - Smart content extraction from your design system

2. **🔍 Intelligent Autocomplete**
   - Real-time search suggestions
   - Instant previews as you type
   - Keyboard navigation (↑↓ arrows, Enter to select)

3. **💡 Smart Suggestions**
   - Context-aware query suggestions
   - Related topic recommendations
   - Quick access to common searches

4. **⚡ Better UX**
   - No need to hit "Search" - results appear instantly
   - Visual hierarchy with icons and badges
   - Seamless sync between autocomplete and full results

## 📁 Files

- **`design-system-search-with-ai.html`** - Enhanced HTML with autocomplete
- **`design-system-search-ai.css`** - Enhanced styling for AI features
- **`design-system-search-ai.js`** - Autocomplete + AI logic

## 🚀 How to Use

### Local Testing

```bash
cd /Users/tylergreff/Documents/intuitive

# Start a local server
python3 -m http.server 8000

# Open in browser
open http://localhost:8000/design-system-search-with-ai.html
```

### Try These Queries

**Natural Language Questions:**
- "What are the button types?"
- "How do I use accessibility features?"
- "What is color contrast?"

**Component Searches:**
- "button"
- "bottom sheet"
- "accessibility"

**Specific Topics:**
- "touch target"
- "color blindness"
- "button sizes"

## 🎯 How It Works

### AI Answer Generation

The current implementation generates AI-style answers by:

1. **Analyzing your query** - Detects question words ("what", "how", etc.)
2. **Searching your index** - Finds the most relevant content
3. **Extracting context** - Pulls description, content, or content blocks
4. **Formatting response** - Presents as a natural language answer

### Example Flow

```
User types: "What are button types?"
              ↓
AI searches index for "button types"
              ↓
Finds top result: Button component page
              ↓
Extracts: "Each button type is visually distinct..."
              ↓
Displays as AI Answer with source citation
```

## 🔧 Customization

### Enhance AI Answers

Edit `design-system-search-ai.js` to improve answer generation:

```javascript
function generateAIAnswer(query, hits) {
  if (!hits || hits.length === 0) return null;

  const topHit = hits[0];
  let answer = '';

  // Add your custom logic here
  if (query.toLowerCase().includes('example')) {
    // Show visual examples for "example" queries
    if (topHit.visual_examples) {
      answer = `Here are examples: ${topHit.visual_examples.map(e => e.description).join(', ')}`;
    }
  }

  return answer;
}
```

### Add More Smart Suggestions

```javascript
{
  sourceId: 'suggestions',
  getItems() {
    const suggestions = [];
    const lowerQuery = query.toLowerCase();

    // Add your custom suggestions
    if (lowerQuery.includes('design')) {
      suggestions.push(
        { title: 'Design foundations', query: 'foundations' },
        { title: 'Design patterns', query: 'patterns' }
      );
    }

    return suggestions;
  }
}
```

### Customize Autocomplete Appearance

Edit `design-system-search-ai.css`:

```css
/* Change autocomplete panel styling */
.aa-Panel {
  background: white;
  border-radius: 12px;
  /* Add your custom styles */
}

/* Style AI answers */
.ai-answer {
  background: linear-gradient(135deg, #eff6ff 0%, #f3f4f6 100%);
  /* Customize to match your brand */
}
```

## 🚀 Advanced: True AI Integration

For production-level AI answers, integrate with Algolia's official AI features:

### Option 1: Algolia NeuralSearch (Recommended)

Algolia's NeuralSearch provides semantic understanding and better relevance:

1. **Enable in Dashboard**
   - Go to your index → Configuration → Relevance
   - Enable "NeuralSearch"

2. **No code changes needed!**
   - Works automatically with your existing queries
   - Improves search accuracy with AI/ML

### Option 2: Algolia Answers API

For conversational Q&A (requires paid plan):

```javascript
// Install Algolia Answers
// npm install @algolia/recommend

import recommend from '@algolia/recommend';

const recommendClient = recommend(APP_ID, SEARCH_API_KEY);

// Get AI answers
async function getAIAnswer(query) {
  const { hits } = await recommendClient.getRecommendations([{
    indexName: INDEX_NAME,
    objectID: query,
    model: 'related-products', // or your model
    maxRecommendations: 1,
  }]);

  return hits[0];
}
```

### Option 3: OpenAI Integration

Integrate with OpenAI's GPT for custom answers:

```javascript
// Requires OpenAI API key and backend endpoint
async function getOpenAIAnswer(query, searchResults) {
  const context = searchResults.map(hit =>
    `${hit.title}: ${hit.description}`
  ).join('\n');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer YOUR_OPENAI_KEY`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{
        role: 'system',
        content: 'You are a helpful assistant for the Intuitive Design System.'
      }, {
        role: 'user',
        content: `Based on this context:\n${context}\n\nAnswer: ${query}`
      }],
    }),
  });

  const data = await response.json();
  return data.choices[0].message.content;
}
```

**Note:** For security, OpenAI calls should go through your backend, not client-side.

## 🎨 UI Features

### Autocomplete Icons

Each source has a unique icon:
- 🤖 AI Answers - Light bulb icon
- 📚 Components - Design/component icon
- 💡 Suggestions - Search icon

Customize in the templates:

```javascript
templates: {
  item({ item, html }) {
    return html`
      <div class="aa-ItemIcon">
        <!-- Your custom SVG icon -->
        <svg>...</svg>
      </div>
    `;
  }
}
```

### Keyboard Navigation

Built-in keyboard shortcuts:
- `↓` / `↑` - Navigate suggestions
- `Enter` - Select suggestion
- `Esc` - Close autocomplete
- `Tab` - Move to next section

### Mobile Responsive

The autocomplete automatically adapts to mobile:
- Touch-friendly hit targets
- Optimized for small screens
- Native mobile interactions

## 📊 Analytics

Track autocomplete interactions:

```javascript
const autocompleteSearch = autocomplete({
  container: '#autocomplete',
  // ... other config

  // Track events
  onSubmit({ state }) {
    // Track search submissions
    analytics.track('Search Submitted', {
      query: state.query
    });
  },

  insights: {
    onSelectEvent({ insights, insightsEvents }) {
      // Track autocomplete selections
      insights('clickedObjectIDsAfterSearch', insightsEvents);
    },
  },
});
```

## 🔄 Migration from Basic Search

If you want to switch from the basic search to AI-enhanced:

1. **Keep both versions** (recommended for testing)
   - Basic: `design-system-search.html`
   - AI: `design-system-search-with-ai.html`

2. **Or replace entirely**:
   ```bash
   cp design-system-search-with-ai.html design-system-search.html
   cp design-system-search-ai.css design-system-search.css
   cp design-system-search-ai.js design-system-search.js
   ```

## 🐛 Troubleshooting

### Autocomplete not showing

1. Check console for errors
2. Verify all libraries are loaded:
   - `algoliasearch`
   - `instantsearch.js`
   - `@algolia/autocomplete-js`
3. Ensure container exists: `<div id="autocomplete"></div>`

### AI answers not appearing

1. AI answers only show when there are search results
2. Check `generateAIAnswer()` function logic
3. Verify results have `description` or `content` fields

### Styling issues

1. Ensure CSS file is loaded
2. Check for CSS conflicts with other stylesheets
3. Verify Autocomplete theme is loaded

## 📚 Resources

- [Algolia Autocomplete Documentation](https://www.algolia.com/doc/ui-libraries/autocomplete/introduction/what-is-autocomplete/)
- [DocSearch Playground](https://community.algolia.com/docsearch-playground/) (inspiration)
- [InstantSearch + Autocomplete](https://www.algolia.com/doc/guides/building-search-ui/going-further/integrate-autocomplete-and-instantsearch/js/)
- [Algolia AI Products](https://www.algolia.com/products/ai-search/)

## 🎉 What's Next?

Potential enhancements:

1. **Recent Searches** - Show user's recent queries
2. **Popular Searches** - Display trending searches
3. **Query Categories** - Group suggestions by type
4. **Rich Previews** - Show images in autocomplete
5. **Voice Search** - Add speech-to-text input
6. **Federated Search** - Search multiple indices
7. **Personalization** - Tailor results to user preferences

---

**Questions?** Check the [main README](README.md) or [Algolia documentation](https://www.algolia.com/doc/).
