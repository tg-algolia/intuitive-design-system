# Intuitive Design System Search with Algolia

This project implements search functionality for the Intuitive Surgical Design System documentation using Algolia InstantSearch.

## 📋 Files Created

### Basic Search Version
- **`design-system-search.html`** - Main search webpage HTML structure
- **`design-system-search.css`** - Stylesheet for the search page
- **`design-system-search.js`** - Search functionality and configuration

### AI-Enhanced Version ⭐ NEW!
- **`design-system-search-with-ai.html`** - AI-powered autocomplete search (like DocSearch playground)
- **`design-system-search-ai.css`** - Enhanced styling with autocomplete
- **`design-system-search-ai.js`** - Autocomplete + AI answer logic
- **`AI-SEARCH-GUIDE.md`** - Complete guide for AI features 📖

### Data Files
- **`combined-design-system-4files.json`** - Your design system data (ready to upload)
- **`combined-design-system-4files.original.json`** - Backup of original data

### Deployment
- **`netlify.toml`** - Netlify configuration
- **`DEPLOY.md`** - Deployment guide

### Reference Files (Optional)
- **`combined-design-system-docsearch.json`** - DocSearch-compatible transformation (for reference)
- **`transform-to-docsearch.js`** - Transformation script (for reference)

## 🎯 Which Version Should You Use?

### AI-Enhanced Version (Recommended) ⭐

**File:** `design-system-search-with-ai.html`

Use this if you want:
- ✅ Autocomplete with instant suggestions (like DocSearch playground)
- ✅ AI-powered answers to questions
- ✅ Smart query suggestions
- ✅ Better user experience with keyboard navigation
- ✅ Modern, interactive search

**Try it:** Questions like "What are button types?" get instant AI answers!

### Basic Version

**File:** `design-system-search.html`

Use this if you want:
- ✅ Simple, straightforward search
- ✅ Lighter JavaScript footprint
- ✅ Traditional search box UI
- ✅ Focus on filtering and browsing

---

## 🎯 Why InstantSearch (Not DocSearch)?

### Why InstantSearch?

Your design system data has a **complex, non-hierarchical structure** that doesn't fit DocSearch's requirements:

❌ **DocSearch expects:**
```json
{
  "lvl0": "Page Title",
  "lvl1": "Heading 1",
  "lvl2": "Heading 2",
  "content": "text"
}
```

✅ **Your data has:**
- Different schemas per record type (accessibility, buttons, bottom sheets)
- Nested arrays (`sub_sections`, `content_blocks`, tables)
- Rich media (images, tables, structured data)
- No clear h1/h2/h3 hierarchy

### InstantSearch Benefits

1. **Works with your original data** - No transformation needed
2. **Custom rendering** - Display tables, images, subsections properly
3. **Better relevance** - Search across all nested fields
4. **Flexible UI** - Complete control over appearance
5. **Rich results** - Show images, tables, and structured content

## 🚀 Setup Instructions

### 1. Create an Algolia Account

1. Go to [algolia.com](https://www.algolia.com/) and sign up (free tier available)
2. Create a new application
3. Get your credentials:
   - **Application ID**
   - **Admin API Key** (for uploading data)
   - **Search-Only API Key** (for the webpage)

### 2. Upload Your Data to Algolia

You'll upload the data manually through the Algolia dashboard:

1. **Go to your Algolia Dashboard** → [https://www.algolia.com/dashboard](https://www.algolia.com/dashboard)

2. **Create a new index** (e.g., `demo_intuitive_test`)

3. **Upload the data**:
   - Click on your new index
   - Go to "Upload record(s)" or use the "Add records" button
   - Upload the file: `combined-design-system-4files.json`
   - Click "Upload"

4. **Configure index settings** (recommended for better search):
   - Go to "Configuration" → "Searchable attributes"
   - Add in this order:
     ```
     title
     page_title
     section
     section_title
     description
     content
     content_blocks
     ```

   - Go to "Facets" and add:
     ```
     section
     section_title
     subsection
     ```

   - Go to "Highlighting" and enable highlighting for:
     ```
     title
     description
     content
     section
     ```

5. **Verify**: Check that all 29 records were uploaded successfully

### 3. Configure the Webpage

Open `design-system-search.js` and update the configuration at the top:

```javascript
// Replace with your Algolia credentials
const searchClient = algoliasearch(
  'YOUR_APP_ID',        // Replace with your Application ID
  'YOUR_SEARCH_API_KEY' // Replace with your Search-Only API Key
);

// Update the index name to match your Algolia index
const search = instantsearch({
  indexName: 'demo_intuitive', // Already updated to your index name
  searchClient,
  insights: true,
});
```

### 4. Test Locally

```bash
# Simple HTTP server with Python
python3 -m http.server 8000

# Or with Node.js
npx http-server
```

Then open: `http://localhost:8000/design-system-search.html`

### 5. Deploy to Netlify

Deploy your search page to make it publicly accessible!

**Quick Deploy (2 minutes):**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `intuitive` folder onto the page
3. Done! Get your live URL

**For detailed instructions**, see [DEPLOY.md](DEPLOY.md) which covers:
- Drag & drop deployment
- Git-based deployment
- Custom domains
- Automatic updates
- Performance optimization

**Other hosting options:**
- **Vercel**: Push to GitHub and connect
- **GitHub Pages**: Commit and enable in settings
- **AWS S3**: Upload to S3 bucket with static hosting

## 🔍 Search Features

### Current Implementation

✅ **Full-text search** across:
- Component titles and descriptions
- Sections and subsections
- Content blocks
- Table data
- Image descriptions

✅ **Filters**:
- By section (e.g., "Accessibility", "Button")
- By category/topic
- Clear all filters

✅ **Rich Results**:
- Component metadata (section, subsection)
- Formatted content blocks
- Data tables (specifications, comparisons)
- Visual examples with images
- Nested subsections

✅ **Smart Highlighting**:
- Search terms highlighted in results
- Context snippets from long content

✅ **Pagination**:
- 20 results per page
- Easy navigation

## 📊 Data Structure Analysis

Your data was transformed from **29 original records** into **75 flattened records** for DocSearch, but **InstantSearch uses your original 29 records directly** with better results.

### Record Types in Your Data

1. **Accessibility** (6 records)
   - Introduction
   - Text legibility
   - Touch targets
   - Color blindness

2. **Button** (10 records)
   - Hero page
   - Anatomy
   - Types (4 types)
   - Behavior/states
   - Sizes
   - Dimensions
   - Guidelines

3. **Bottom Sheet** (13 records)
   - Hero page
   - Anatomy
   - Types (7 types)
   - Behavior
   - States
   - Alignment
   - Spacing

## 🎨 Customization

### Styling

The page uses a modern design with:
- Gradient header (purple/blue)
- Clean card-based layout
- Responsive design (mobile-friendly)
- Hover effects and transitions

To customize colors, edit `design-system-search.css`:

```css
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Change to your brand colors */
}

.hit-badge {
  background: #667eea;
  /* Change badge colors */
}
```

### Search Relevance

Edit search settings in the Algolia Dashboard:

1. Go to your index → "Configuration" → "Searchable attributes"
2. Reorder attributes by importance (drag and drop):
   - `title` (most important)
   - `description` (second priority)
   - `content` (third priority)
   - etc.

### Filters

Add more filters by modifying the widgets section in `design-system-search.js`:

```javascript
// Add a filter for component type
search.addWidgets([
  instantsearch.widgets.refinementList({
    container: '#type-filter',
    attribute: 'subsection',
    limit: 5,
  })
]);
```

Don't forget to add the corresponding HTML container in `design-system-search.html`:

```html
<h3>Component Type</h3>
<div id="type-filter"></div>
```

## 🐛 Troubleshooting

### No Results Showing

1. Check browser console for errors
2. Verify your API keys are correct in `design-system-search.js`
3. Ensure data was uploaded to Algolia (check dashboard)
4. Verify index name matches in both Algolia and `design-system-search.js` (currently set to `demo_intuitive_test`)

### CORS Errors

- Algolia should work from any domain
- If testing locally, use `http://localhost` not `file://`

### Search Returns Nothing

1. Go to Algolia dashboard → Browse
2. Verify records are present
3. Check `searchableAttributes` configuration
4. Try searching in Algolia dashboard first

## 📈 Next Steps

### Recommended Enhancements

1. **Add more filters**:
   - Component status (stable, beta, deprecated)
   - Platform (web, mobile, embedded)
   - Framework compatibility

2. **Analytics**:
   - Track popular searches
   - Monitor zero-result queries
   - A/B test relevance settings

3. **Advanced features**:
   - Query suggestions (autocomplete)
   - "Did you mean?" spelling correction
   - Related components recommendations
   - Recently viewed items

4. **Better metadata**:
   - Add tags/keywords to each component
   - Version information
   - Last updated date
   - Usage examples count

## 📖 Resources

- [Algolia InstantSearch.js Docs](https://www.algolia.com/doc/guides/building-search-ui/what-is-instantsearch/js/)
- [InstantSearch Widgets](https://www.algolia.com/doc/api-reference/widgets/js/)
- [Search UI Best Practices](https://www.algolia.com/doc/guides/building-search-ui/ui-and-ux-patterns/in-depth/best-practices/js/)
- [Algolia Dashboard](https://www.algolia.com/dashboard)

## 🤔 DocSearch vs InstantSearch Summary

| Feature | DocSearch | InstantSearch |
|---------|-----------|---------------|
| **Setup Complexity** | Simple | Moderate |
| **Data Structure** | Must be hierarchical | Flexible |
| **Customization** | Limited | Complete control |
| **Your Data** | ❌ Requires transformation | ✅ Works as-is |
| **Rich Content** | ❌ Limited | ✅ Tables, images, nested data |
| **Recommended** | ❌ Not for this use case | ✅ **YES** |

## 📝 Notes

- The original data is preserved in `combined-design-system-4files.original.json`
- DocSearch transformation is available in `combined-design-system-docsearch.json` for reference
- This implementation uses **InstantSearch** which is better suited for your complex data structure
- Search-only API keys are safe to expose in client-side code
- Admin API keys should NEVER be exposed (only use in Node.js scripts)

---

**Need help?** Check the Algolia documentation or search in their community forum.
