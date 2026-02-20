# Algolia AskAI Integration Setup

Your code is now ready to use real Algolia AskAI! Here's how to complete the setup.

## 🔑 Add Your Assistant ID

### Step 1: Get Your Assistant ID

You should already have your Assistant ID from creating the assistant in Algolia dashboard.

If you need to find it:
1. Go to [Algolia Dashboard](https://dashboard.algolia.com/)
2. Navigate to **AI Search & Discovery** → **AskAI**
3. Select your assistant
4. Copy the **Assistant ID** (format: `asst_xxxxxxxxxxxxx`)

### Step 2: Add It to Your Code

Open `design-system-search-ai.js` and update line 7:

```javascript
const ASKAI_ASSISTANT_ID = 'asst_xxxxxxxxxxxxx'; // Replace with your actual Assistant ID
```

**Before:**
```javascript
const ASKAI_ASSISTANT_ID = 'YOUR_ASSISTANT_ID';
```

**After:**
```javascript
const ASKAI_ASSISTANT_ID = 'asst_1234567890abcdef'; // Your real ID
```

### Step 3: Test Locally

```bash
cd /Users/tylergreff/Documents/intuitive
python3 -m http.server 8000
```

Open: `http://localhost:8000/index.html`

### Step 4: Try It Out!

Type questions like:
- "What are the button types?"
- "How do I use accessibility features?"
- "Explain color contrast requirements"

You should now see **real AI-generated answers** instead of simulated ones!

## 🎨 How It Works Now

### With Real AskAI (After adding Assistant ID)

```
User types: "What are button types?"
              ↓
Calls Algolia AskAI API with your Assistant
              ↓
AI generates natural language answer
              ↓
Shows answer with "AI Answer (Powered by Algolia)" header
              ↓
Includes source citations from your design system
```

### Fallback Mode (If Assistant ID not configured)

```
User types: "What are button types?"
              ↓
Uses local generateAIAnswer function
              ↓
Extracts relevant content from search results
              ↓
Shows answer with "Suggested Answer" header
```

## 🔧 Verification Checklist

- [ ] Assistant ID added to `design-system-search-ai.js` line 7
- [ ] ID format is correct: `asst_xxxxxxxxxxxxx`
- [ ] API key has permissions to access AskAI
- [ ] Index name matches: `demo_intuitive`
- [ ] Browser console shows no errors
- [ ] AI answers appear when typing questions

## 🐛 Troubleshooting

### "Network Error" or 401/403 Errors

**Problem:** API key doesn't have AskAI permissions

**Solution:**
1. Go to Algolia Dashboard → API Keys
2. Check your Search API Key permissions
3. Ensure it has access to "AskAI" or "Assistants"
4. You may need to use a different API key with higher permissions

### No AI Answers Showing

**Problem:** Assistant ID is incorrect or not configured

**Check:**
```javascript
// Open browser console and run:
console.log(ASKAI_ASSISTANT_ID);
// Should output: "asst_xxxxxxxxxxxxx"
// NOT: "YOUR_ASSISTANT_ID"
```

**Fix:** Update the Assistant ID in the code

### AI Answers Are Too Generic

**Problem:** Assistant needs better training or context

**Solution:**
1. Go to Algolia Dashboard → AskAI
2. Review your assistant's configuration
3. Add more training data or examples
4. Adjust the assistant's instructions/prompt

### Getting Simulated Answers Instead of Real AI

**Problem:** Fallback mode is being used

**Check in browser console:**
```javascript
// You should see API calls to:
// https://T3J6BKODKM-dsn.algolia.net/1/assistants/YOUR_ID/completion

// If you don't see these calls, the real AI isn't being used
```

**Common causes:**
- Assistant ID not updated (still `YOUR_ASSISTANT_ID`)
- API key lacks permissions
- Network/CORS issues

## 📊 Monitoring AskAI Usage

### View Analytics

1. Go to Algolia Dashboard
2. Navigate to **Analytics** → **AskAI**
3. See:
   - Number of queries
   - Most common questions
   - Answer quality metrics
   - User engagement

### API Response Structure

When AskAI works correctly, you'll get:

```json
{
  "answer": "Buttons come in four types: Solid high contrast for primary actions...",
  "sources": [
    {
      "title": "Button",
      "url": "https://design.intuitive.com/...",
      "objectID": "button-section-types"
    }
  ],
  "conversationId": "conv_xxxxx"
}
```

## 🚀 Advanced Configuration

### Conversation History

The code maintains a default conversation ID. To track per-user conversations:

```javascript
// In design-system-search-ai.js, update the getAskAIAnswer function:

let userConversationId = localStorage.getItem('askai_conversation_id') || 'default';

async function getAskAIAnswer(query) {
  // ... existing code ...
  body: JSON.stringify({
    userQuery: query,
    conversationId: userConversationId, // Use stored conversation ID
    query: {
      filters: '',
    }
  }),
  // ... rest of code ...

  // Store the conversation ID
  if (data.conversationId) {
    localStorage.setItem('askai_conversation_id', data.conversationId);
  }
}
```

### Add Filters

Restrict AI to specific content:

```javascript
body: JSON.stringify({
  userQuery: query,
  conversationId: 'default',
  query: {
    filters: 'section:Button OR section:Accessibility', // Only search these sections
  }
}),
```

### Custom Context

Provide additional context to the AI:

```javascript
body: JSON.stringify({
  userQuery: query,
  conversationId: 'default',
  context: {
    userRole: 'designer',
    productType: 'web',
  },
  query: {
    filters: '',
  }
}),
```

## 📈 Testing Different Queries

### Good Questions for AskAI

✅ "What are the button types and when should I use each one?"
✅ "How do I ensure my design is accessible?"
✅ "What are the color contrast requirements?"
✅ "Explain the bottom sheet component"
✅ "What size button should I use for mobile?"

### Less Ideal Queries

❌ "button" (too vague - use regular search)
❌ "show me everything" (too broad)
❌ Single word searches (better for regular autocomplete)

## 🎯 Success Indicators

When AskAI is working correctly:

1. **Visual indicator**: Header says "AI Answer (Powered by Algolia)" with lightning bolt icon
2. **Natural language**: Answers are conversational, not just excerpts
3. **Multiple sources**: Footer shows multiple source documents
4. **Contextual**: Answers directly address the question asked
5. **Fast**: Responses appear within 1-2 seconds

## 📚 Resources

- [Algolia AskAI Documentation](https://www.algolia.com/doc/guides/ai-search/ask-ai/)
- [AskAI API Reference](https://www.algolia.com/doc/rest-api/ai-search/)
- [Best Practices for AskAI](https://www.algolia.com/doc/guides/ai-search/ask-ai/best-practices/)

## 🔄 Redeploy to Netlify

After adding your Assistant ID:

1. **Save all changes**
2. **Open folder:**
   ```bash
   open /Users/tylergreff/Documents/intuitive
   ```
3. **Drag to Netlify** to update your live site
4. **Test on production** URL

Your AI-powered search will now work on your live site! 🎉

---

**Questions?** Check the [AI Search Guide](AI-SEARCH-GUIDE.md) or [main README](README.md).
