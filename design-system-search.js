// ========================================
// CONFIGURATION
// Credentials are injected via config.js (generated from environment variables).
// See scripts/generate-config.js and .env.example.
// ========================================
const APP_ID = window.ALGOLIA_CONFIG.appId;
const SEARCH_API_KEY = window.ALGOLIA_CONFIG.searchApiKey;
const INDEX_NAME = 'demo_intuitive';
const ASKAI_ASSISTANT_ID = window.ALGOLIA_CONFIG.askAIAssistantId;

const searchClient = algoliasearch(APP_ID, SEARCH_API_KEY);
const index = searchClient.initIndex(INDEX_NAME);

// ========================================
// AI-Powered Autocomplete
// ========================================
const { autocomplete, getAlgoliaResults } = window['@algolia/autocomplete-js'];

// Real Algolia AskAI integration
async function getAskAIAnswer(query) {
  try {
    const url = `https://${APP_ID}-dsn.algolia.net/1/assistants/${ASKAI_ASSISTANT_ID}/completion`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'X-Algolia-Application-Id': APP_ID,
        'X-Algolia-API-Key': SEARCH_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userQuery: query,
        conversationId: 'default',
        query: {
          filters: '',
        },
      }),
    });

    if (!response.ok) {
      console.error('AskAI API error:', response.status);
      return null;
    }

    const data = await response.json();
    return {
      answer: data.answer || data.text || null,
      sources: data.sources || [],
      conversationId: data.conversationId,
    };
  } catch (error) {
    console.error('Error calling AskAI:', error);
    return null;
  }
}

// Fallback: Helper function to generate AI-style answers from search results
// (Used if AskAI is not configured or fails)
function generateAIAnswer(query, hits) {
  if (!hits || hits.length === 0) return null;

  const topHit = hits[0];
  let answer = '';

  if (query.toLowerCase().includes('what') || query.toLowerCase().includes('how')) {
    if (topHit.description) {
      answer = topHit.description;
    } else if (topHit.content) {
      answer = topHit.content;
    } else if (topHit.content_blocks && topHit.content_blocks.length > 0) {
      answer = topHit.content_blocks[0];
    }
  } else {
    const componentName = topHit.title || topHit.page_title || topHit.section;
    answer = `${componentName}: ${topHit.description || topHit.content || 'Information about this component'}`;
  }

  return answer;
}

// Initialize Autocomplete
autocomplete({
  container: '#autocomplete',
  placeholder: 'Ask a question or search components...',
  openOnFocus: true,
  detachedMediaQuery: 'none', // Keep attached on mobile

  getSources({ query }) {
    if (!query) {
      return [];
    }

    return [
      // AI Answer Source (Powered by Algolia AskAI)
      {
        sourceId: 'aiAnswer',
        async getItems() {
          // Use real AskAI if Assistant ID is configured
          if (ASKAI_ASSISTANT_ID && ASKAI_ASSISTANT_ID !== 'YOUR_ASSISTANT_ID') {
            const result = await getAskAIAnswer(query);

            if (result && result.answer) {
              return [{
                query,
                answer: result.answer,
                sources: result.sources,
                isRealAI: true,
              }];
            }
          }

          // Fallback to simulated AI answer
          const { hits } = await index.search(query, {
            hitsPerPage: 1,
          });

          const answer = generateAIAnswer(query, hits);

          return answer ? [{ query, answer, source: hits[0], isRealAI: false }] : [];
        },
        templates: {
          header() {
            return '🤖 AI Answer';
          },
          item({ item, html }) {
            // Real AskAI answer template
            if (item.isRealAI) {
              return html`
                <div class="ai-answer">
                  <div class="ai-answer-header">
                    <div class="ai-answer-icon">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div class="ai-answer-title">AI Answer (Powered by Algolia)</div>
                  </div>
                  <div class="ai-answer-content">${item.answer}</div>
                  ${item.sources && item.sources.length > 0 ? html`
                    <div class="ai-answer-footer">
                      <strong>Sources:</strong> ${item.sources.map(s => s.title || s.name).join(', ')}
                    </div>
                  ` : ''}
                </div>
              `;
            }

            // Fallback simulated answer template
            return html`
              <div class="ai-answer">
                <div class="ai-answer-header">
                  <div class="ai-answer-icon">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div class="ai-answer-title">Suggested Answer</div>
                </div>
                <div class="ai-answer-content">${item.answer}</div>
                <div class="ai-answer-footer">
                  Source: ${item.source?.title || item.source?.page_title || item.source?.section || 'Design System'}
                </div>
              </div>
            `;
          },
        },
        getItemUrl({ item }) {
          // For real AI answers with sources
          if (item.isRealAI && item.sources && item.sources.length > 0) {
            return item.sources[0].url;
          }
          // For fallback answers
          return item.source?.url;
        },
      },

      // Main Search Results
      {
        sourceId: 'components',
        getItems() {
          return getAlgoliaResults({
            searchClient,
            queries: [
              {
                indexName: INDEX_NAME,
                query,
                params: {
                  hitsPerPage: 6,
                  attributesToSnippet: ['description:50', 'content:50'],
                  snippetEllipsisText: '...',
                },
              },
            ],
          });
        },
        templates: {
          header() {
            return '📚 Components & Patterns';
          },
          item({ item, components, html }) {
            const title = item.title || item.page_title || item.section || 'Untitled';
            const description = item.description || item.content || '';
            const section = item.section || item.section_title || '';

            return html`
              <div class="aa-ItemContent">
                <div class="aa-ItemIcon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <div class="aa-ItemContentBody">
                  <div class="aa-ItemContentTitle">
                    ${components.Highlight({ hit: item, attribute: 'title' }) ||
                      components.Highlight({ hit: item, attribute: 'page_title' }) ||
                      title}
                  </div>
                  <div class="aa-ItemContentDescription">
                    ${components.Snippet({ hit: item, attribute: 'description' }) ||
                      components.Snippet({ hit: item, attribute: 'content' }) ||
                      description.substring(0, 80) + '...'}
                  </div>
                  ${section ? html`<div class="aa-ItemContentSubtitle">${section}</div>` : ''}
                </div>
              </div>
            `;
          },
        },
        getItemUrl({ item }) {
          return item.url;
        },
        onSelect({ item }) {
          search.helper.setQuery(item.title || item.page_title || '').search();
        },
      },

      // Quick Actions / Suggestions
      {
        sourceId: 'suggestions',
        getItems() {
          // Generate smart suggestions based on query
          const suggestions = [];
          const lowerQuery = query.toLowerCase();

          if (lowerQuery.includes('button')) {
            suggestions.push(
              { title: 'Button types and hierarchy', query: 'button types' },
              { title: 'Button sizes and dimensions', query: 'button sizes' },
              { title: 'Button accessibility', query: 'button accessibility' }
            );
          } else if (lowerQuery.includes('accessibility') || lowerQuery.includes('a11y')) {
            suggestions.push(
              { title: 'Accessibility guidelines', query: 'accessibility' },
              { title: 'Color contrast requirements', query: 'color contrast' },
              { title: 'Touch target sizing', query: 'touch target' }
            );
          } else if (lowerQuery.includes('color')) {
            suggestions.push(
              { title: 'Color contrast guidelines', query: 'color contrast' },
              { title: 'Color blindness support', query: 'color blindness' }
            );
          }

          return suggestions;
        },
        templates: {
          header() {
            return '💡 Suggestions';
          },
          item({ item, html }) {
            return html`
              <div class="aa-ItemContent">
                <div class="aa-ItemIcon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div class="aa-ItemContentBody">
                  <div class="aa-ItemContentTitle">${item.title}</div>
                </div>
              </div>
            `;
          },
        },
        onSelect({ item, setQuery }) {
          setQuery(item.query);
          search.helper.setQuery(item.query).search();
        },
      },
    ];
  },

  // Sync autocomplete with InstantSearch
  onSubmit({ state }) {
    search.helper.setQuery(state.query).search();
  },
});

// ========================================
// InstantSearch Integration
// ========================================
const search = instantsearch({
  indexName: INDEX_NAME,
  searchClient,
  insights: true,
});

// Custom Hit Template
function getHitTemplate(hit) {
  const hasSubsections = hit.sub_sections && hit.sub_sections.length > 0;
  const hasContentBlocks = hit.content_blocks && hit.content_blocks.length > 0;
  const hasTables = hit.key_considerations_table || hit.variables_table ||
                    hit.criteria_table || hit.comparison_table || hit.hierarchy_table;
  const hasVisualExamples = hit.visual_examples && hit.visual_examples.length > 0;

  let html = '<div class="hit-content">';

  // Header with title and badge
  html += '<div class="hit-header">';
  html += '<div>';
  if (hit.title || hit.page_title) {
    const title = hit.title || hit.page_title;
    html += `<h3 class="hit-title">`;
    if (hit.url) {
      html += `<a href="${hit.url}" target="_blank">${instantsearch.highlight({ attribute: 'title', hit }) || title}</a>`;
    } else {
      html += instantsearch.highlight({ attribute: 'title', hit }) || title;
    }
    html += `</h3>`;
  }

  html += '<div class="hit-meta">';
  if (hit.section) {
    html += `<span class="hit-meta-item"><strong>Section:</strong> ${hit.section}</span>`;
  }
  if (hit.subsection) {
    html += `<span class="hit-meta-item"><strong>Subsection:</strong> ${hit.subsection}</span>`;
  }
  if (hit.section_title) {
    html += `<span class="hit-meta-item"><strong>Topic:</strong> ${hit.section_title}</span>`;
  }
  html += '</div>';
  html += '</div>';

  const badgeType = hit.objectID.split('-')[0] || 'component';
  html += `<span class="hit-badge">${badgeType}</span>`;
  html += '</div>';

  if (hit.description) {
    html += `<div class="hit-description">${instantsearch.snippet({ attribute: 'description', hit }) || hit.description}</div>`;
  }

  if (hit.content) {
    html += `<div class="hit-description">${instantsearch.snippet({ attribute: 'content', hit }) || hit.content}</div>`;
  }

  if (hasContentBlocks) {
    html += '<div class="hit-content-blocks">';
    hit.content_blocks.forEach(block => {
      html += `<p>${block}</p>`;
    });
    html += '</div>';
  }

  if (hasTables) {
    const table = hit.key_considerations_table || hit.variables_table ||
                  hit.criteria_table || hit.comparison_table || hit.hierarchy_table;
    html += '<div class="hit-table"><table>';
    const headers = Object.keys(table[0]);
    html += '<thead><tr>';
    headers.forEach(header => {
      html += `<th>${header.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</th>`;
    });
    html += '</tr></thead>';
    html += '<tbody>';
    table.forEach(row => {
      html += '<tr>';
      headers.forEach(header => {
        html += `<td>${row[header] || ''}</td>`;
      });
      html += '</tr>';
    });
    html += '</tbody></table></div>';
  }

  if (hasSubsections) {
    html += '<div class="hit-subsections">';
    hit.sub_sections.forEach(subsection => {
      html += '<div class="hit-subsection">';
      if (subsection.type || subsection.title) {
        html += `<h4>${subsection.type || subsection.title}</h4>`;
      }
      if (subsection.description) {
        html += `<p>${subsection.description}</p>`;
      }
      html += '</div>';
    });
    html += '</div>';
  }

  if (hasVisualExamples) {
    html += '<div class="hit-images">';
    hit.visual_examples.forEach(example => {
      html += '<div class="hit-image">';
      if (example.image_url) {
        html += `<img src="${example.image_url}" alt="${example.description || ''}" loading="lazy">`;
      }
      if (example.description) {
        html += `<div class="hit-image-caption">${example.description}</div>`;
      }
      html += '</div>';
    });
    html += '</div>';
  }

  html += '</div>';
  return html;
}

// ========================================
// Widgets Configuration
// ========================================

// Stats
search.addWidgets([
  instantsearch.widgets.stats({
    container: '#stats',
  })
]);

// Hits with custom template
search.addWidgets([
  instantsearch.widgets.hits({
    container: '#hits',
    templates: {
      item(hit) {
        return getHitTemplate(hit);
      },
      empty(results, { html }) {
        return html`
          <div class="empty-state">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3>No results found for "${results.query}"</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        `;
      },
    },
  })
]);

// Pagination
search.addWidgets([
  instantsearch.widgets.pagination({
    container: '#pagination',
    padding: 2,
    showFirst: false,
    showLast: false,
  })
]);

// Topic Filter (section_title)
search.addWidgets([
  instantsearch.widgets.refinementList({
    container: '#topic-filter',
    attribute: 'section_title',
    limit: 10,
  })
]);

// Section Filter
search.addWidgets([
  instantsearch.widgets.refinementList({
    container: '#section-filter',
    attribute: 'section',
    limit: 10,
  })
]);

// Platform Filter (subsection)
search.addWidgets([
  instantsearch.widgets.refinementList({
    container: '#subsection-filter',
    attribute: 'subsection',
    limit: 10,
  })
]);

// Clear Filters
search.addWidgets([
  instantsearch.widgets.clearRefinements({
    container: '#clear-refinements',
  })
]);

// Start the search
search.start();

// Trigger initial search to show all results
setTimeout(() => {
  if (search.helper) {
    search.helper.setQuery('').search();
  }
}, 100);
