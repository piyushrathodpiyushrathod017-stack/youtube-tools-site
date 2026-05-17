// All 12 Creator Tools Implementation

(function() {
  'use strict';

  // Data placeholders (will be loaded from JSON or use fallback)
  let data = {
    titles: { niches: {} },
    hashtags: { categories: {} },
    hooks: { hooks: {}, variables: {} },
    keywords: { niches: {} },
    captions: { styles: {}, templates: {}, effects: {} }
  };

  // Load data
  async function loadData() {
    const files = ['titles', 'hashtags', 'hooks', 'keywords', 'captions'];
    
    // Try multiple path patterns depending on current page depth
    const paths = [
      'data/',           // from root
      '../data/',        // from tools/ or blog/
      '../../data/'      // from deeper pages
    ];
    
    for (const file of files) {
      let loaded = false;
      for (const base of paths) {
        try {
          const response = await fetch(`${base}${file}.json`);
          if (response.ok) {
            const json = await response.json();
            Object.assign(data, { [file]: json });
            loaded = true;
            break;
          }
        } catch (e) {
          // continue to next path
        }
      }
      if (!loaded) {
        console.log(`Using fallback data for ${file}`);
      }
    }

    // Initialize tools after data loaded
    initAllTools();
  }

  // Fallback data
  const fallbackData = {
    titles: {
      niches: {
        gaming: {
          templates: ["I CAN'T BELIEVE THIS ${adjective} ${noun} IN ${game}"],
          adjectives: ["INSANE", "CRAZY", "UNBELIEVABLE"],
          nouns: ["MOMENT", "STRATEGY", "MOVE"],
          verbs: ["WIN", "PLAY", "BUILD"],
          games: ["Fortnite", "Minecraft", "Valorant"]
        }
      }
    },
    hashtags: {
      categories: {
        gaming: {
          keywords: {
            fortnite: ["#Fortnite", "#Gaming", "#FortniteBattleRoyale"]
          }
        }
      }
    },
    hooks: {
      hooks: {
        curiosity: ["You won't believe what happens when I ${verb}..."],
        howto: ["How to ${verb} ${topic} in 5 minutes"]
      },
      variables: {
        niches: ["YouTube", "Content Creator"],
        topics: ["YouTube", "Shorts", "Thumbnail"],
        verbs: ["grow", "boost", "improve"],
        adjectives: ["ultimate", "secret", "powerful"]
      }
    },
    keywords: {
      niches: {
        gaming: { keywords: ["fortnite", "minecraft"], suggestions: ["gaming highlights"] }
      }
    },
    captions: {
      styles: { bold: { name: "Bold", format: "ALL CAPS" } },
      templates: { intro: ["POV: You finally learn the truth 😱"] },
      effects: { pause: ["Wait...", "Hold up..."] }
    }
  };

  // Initialize all tools
  function initAllTools() {
    // Merge fallback
    Object.keys(fallbackData).forEach(key => {
      if (!data[key] || Object.keys(data[key]).length === 0) {
        data[key] = fallbackData[key];
      }
    });

    // Tool initializers
    if (document.getElementById('title-generator')) initTitleGenerator();
    if (document.getElementById('hashtag-generator')) initHashtagGenerator();
    if (document.getElementById('thumbnail-previewer')) initThumbnailPreviewer();
    if (document.getElementById('seo-score-checker')) initSEOScoreChecker();
    if (document.getElementById('description-formatter')) initDescriptionFormatter();
    if (document.getElementById('tag-extractor')) initTagExtractor();
    if (document.getElementById('thumbnail-downloader')) initThumbnailDownloader();
    if (document.getElementById('video-idea-generator')) initVideoIdeaGenerator();
    if (document.getElementById('keyword-organizer')) initKeywordOrganizer();
    if (document.getElementById('script-formatter')) initScriptFormatter();
    if (document.getElementById('hook-generator')) initHookGenerator();
    if (document.getElementById('shorts-caption-maker')) initShortsCaptionMaker();
  }

  // ==== 1. Title Generator ====
  function initTitleGenerator() {
    const nicheSelect = document.getElementById('niche-select');
    const generateBtn = document.getElementById('generate-titles');
    const output = document.getElementById('title-output');

    if (!generateBtn) return;

    // Populate niches
    if (nicheSelect && data.titles.niches) {
      Object.keys(data.titles.niches).forEach(niche => {
        const option = document.createElement('option');
        option.value = niche;
        option.textContent = niche.charAt(0).toUpperCase() + niche.slice(1);
        nicheSelect.appendChild(option);
      });
    }

    generateBtn.addEventListener('click', function() {
      const niche = nicheSelect?.value || 'gaming';
      const titles = generateTitles(niche, 5);
      
      if (output) {
        output.innerHTML = titles.map((title, i) => `
          <div class="result-item flex-between">
            <span>${title}</span>
            <button class="btn-sm btn-outline copy-btn" data-text="${title.replace(/"/g, '&quot;')}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </button>
          </div>
        `).join('');

        output.querySelectorAll('.copy-btn').forEach(btn => {
          btn.addEventListener('click', function() {
            window.appUtils.copyToClipboard(this.dataset.text);
            window.appUtils.showToast('Copied!');
          });
        });
      }
    });
  }

  function generateTitles(niche, count) {
    const nicheData = data.titles.niches[niche] || data.titles.niches.gaming;
    const templates = nicheData.templates || [];
    const titles = [];

    for (let i = 0; i < count; i++) {
      const template = templates[Math.floor(Math.random() * templates.length)];
      let title = template;
      
      // Replace variables
      title = title.replace(/\$\{adjective\}/g, () => randomItem(nicheData.adjectives || []) || 'AMAZING');
      title = title.replace(/\$\{noun\}/g, () => randomItem(nicheData.nouns || []) || 'TRICK');
      title = title.replace(/\$\{verb\}/g, () => randomItem(nicheData.verbs || []) || 'LEARN');
      title = title.replace(/\$\{game\}/g, () => randomItem(nicheData.games || []) || 'Fortnite');
      title = title.replace(/\$\{audience\}/g, () => randomItem(nicheData.audience || []) || 'CREATORS');
      title = title.replace(/\$\{time\}/g, () => randomItem(nicheData.time || []) || '7 DAYS');
      title = title.replace(/\$\{number\}/g, () => randomItem(nicheData.number || []) || '10');
      
      titles.push(title);
    }
    return titles;
  }

  // ==== 2. Hashtag Generator ====
  function initHashtagGenerator() {
    const keywordInput = document.getElementById('hashtag-keyword');
    const categorySelect = document.getElementById('hashtag-category');
    const generateBtn = document.getElementById('generate-hashtags');
    const output = document.getElementById('hashtag-output');

    if (!generateBtn) return;

    // Populate categories
    if (categorySelect && data.hashtags.categories) {
      Object.keys(data.hashtags.categories).forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
        categorySelect.appendChild(option);
      });
    }

    generateBtn.addEventListener('click', function() {
      const keyword = keywordInput?.value?.toLowerCase() || '';
      const category = categorySelect?.value || 'gaming';
      const hashtags = generateHashtags(keyword, category);

      if (output) {
        output.innerHTML = `
          <div class="result-item">
            <div class="flex gap-2 flex-wrap">
              ${hashtags.map(tag => `<span class="text-primary font-semibold">${tag}</span>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary copy-all-btn mt-4" data-text="${hashtags.join(' ')}">
            Copy All Hashtags
          </button>
        `;

        output.querySelector('.copy-all-btn')?.addEventListener('click', function() {
          window.appUtils.copyToClipboard(this.dataset.text);
          window.appUtils.showToast('Copied!');
        });
      }
    });
  }

  function generateHashtags(keyword, category) {
    const categoryData = data.hashtags.categories[category] || data.hashtags.categories.gaming;
    let hashtags = [];

    // Get category keywords
    if (categoryData.keywords && keyword && categoryData.keywords[keyword]) {
      hashtags = [...categoryData.keywords[keyword]];
    } else if (categoryData.keywords) {
      const firstKey = Object.keys(categoryData.keywords)[0];
      if (firstKey) {
        hashtags = [...categoryData.keywords[firstKey]];
      }
    }

    // Add general hashtags
    if (categoryData.general) {
      hashtags = [...hashtags, ...categoryData.general];
    }

    return hashtags.slice(0, 15);
  }

  // ==== 3. Thumbnail Previewer ====
  function initThumbnailPreviewer() {
    const fileInput = document.getElementById('thumbnail-upload');
    const preview = document.getElementById('thumbnail-preview-img');
    const previewContainer = document.getElementById('thumbnail-preview');
    const titleInput = document.getElementById('thumbnail-title');
    const durationInput = document.getElementById('thumbnail-duration');
    const viewsInput = document.getElementById('thumbnail-views');

    if (!fileInput) return;

    fileInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          if (preview) {
            preview.src = e.target.result;
            previewContainer?.classList.remove('hidden');
          }
        };
        reader.readAsDataURL(file);
      }
    });

    // Live update overlay text
    if (titleInput) {
      const displayTitle = document.getElementById('preview-title');
      titleInput.addEventListener('input', function() {
        if (displayTitle) displayTitle.textContent = this.value || 'Your Video Title';
      });
    }

    if (durationInput) {
      const displayDuration = document.getElementById('preview-duration');
      durationInput.addEventListener('input', function() {
        if (displayDuration) displayDuration.textContent = this.value || '10:30';
      });
    }
  }

  // ==== 4. SEO Score Checker ====
  function initSEOScoreChecker() {
    const analyzeBtn = document.getElementById('analyze-seo');
    const titleInput = document.getElementById('seo-title');
    const descInput = document.getElementById('seo-description');
    const tagsInput = document.getElementById('seo-tags');

    if (!analyzeBtn) return;

    analyzeBtn.addEventListener('click', function() {
      const title = titleInput?.value || '';
      const description = descInput?.value || '';
      const tags = tagsInput?.value || '';

      const score = calculateSEOScore(title, description, tags);
      displaySEOResult(score);
    });
  }

  function calculateSEOScore(title, desc, tags) {
    const score = { total: 0, breakdown: [] };

    // Title check (30 points)
    const titleLength = title.length;
    let titleScore = 0;
    if (titleLength >= 50 && titleLength <= 60) titleScore = 30;
    else if (titleLength >= 40 && titleLength <= 70) titleScore = 20;
    else if (titleLength >= 30 && titleLength <= 80) titleScore = 10;
    score.breakdown.push({ name: 'Title Length', score: titleScore, max: 30, message: titleLength < 30 ? 'Too short' : titleLength > 70 ? 'Too long' : 'Optimal' });
    score.total += titleScore;

    // Description check (30 points)
    const descLength = desc.length;
    let descScore = 0;
    if (descLength >= 150 && descLength <= 160) descScore = 30;
    else if (descLength >= 100 && descLength <= 200) descScore = 20;
    else if (descLength >= 50 && descLength <= 250) descScore = 10;
    score.breakdown.push({ name: 'Description Length', score: descScore, max: 30, message: descLength < 50 ? 'Too short' : descLength > 200 ? 'Too long' : 'Optimal' });
    score.total += descScore;

    // Tags check (40 points)
    const tagArray = tags.split(',').map(t => t.trim()).filter(t => t);
    let tagsScore = 0;
    if (tagArray.length >= 5) tagsScore = 40;
    else if (tagArray.length >= 3) tagsScore = 25;
    else if (tagArray.length >= 1) tagsScore = 15;
    score.breakdown.push({ name: 'Tags', score: tagsScore, max: 40, message: `You have ${tagArray.length} tags (recommended 5-10)` });
    score.total += tagsScore;

    return score;
  }

  function displaySEOResult(score) {
    const container = document.getElementById('seo-result');
    if (!container) return;

    const percentage = score.total;
    let colorClass = 'score-poor';
    let label = 'Poor';

    if (percentage >= 90) { colorClass = 'score-excellent'; label = 'Excellent'; }
    else if (percentage >= 70) { colorClass = 'score-good'; label = 'Good'; }
    else if (percentage >= 50) { colorClass = 'score-fair'; label = 'Fair'; }

    container.innerHTML = `
      <div class="flex-center">
        <div class="score-circle ${colorClass}">${percentage}%</div>
      </div>
      <div class="text-center mt-4">
        <span class="text-xl font-bold ${colorClass.replace('score', 'text')}">${label}</span>
      </div>
      <div class="mt-6">
        ${score.breakdown.map(item => `
          <div class="mb-4">
            <div class="flex-between mb-2">
              <span class="font-semibold">${item.name}</span>
              <span class="text-gray">${item.score}/${item.max}</span>
            </div>
            <div class="score-bar">
              <div class="score-fill ${item.score >= item.max * 0.7 ? 'bg-green-500' : item.score >= item.max * 0.4 ? 'bg-yellow-500' : 'bg-red-500'}" style="width: ${(item.score / item.max) * 100}%"></div>
            </div>
            <p class="text-sm text-gray mt-1">${item.message}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ==== 5. Description Formatter ====
  function initDescriptionFormatter() {
    const formatBtn = document.getElementById('format-description');
    const input = document.getElementById('description-input');
    const options = {
      addTimestamps: document.getElementById('opt-timestamps'),
      addEmoji: document.getElementById('opt-emoji'),
      addLinks: document.getElementById('opt-links')
    };

    if (!formatBtn) return;

    formatBtn.addEventListener('click', function() {
      const text = input?.value || '';
      const formatted = formatDescription(text, options);
      document.getElementById('description-output').textContent = formatted;
    });

    document.querySelectorAll('.copy-desc-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const text = document.getElementById('description-output').textContent;
        window.appUtils.copyToClipboard(text);
        window.appUtils.showToast('Copied!');
      });
    });
  }

  function formatDescription(text, options) {
    let formatted = text;

    if (options.addEmoji?.checked) {
      const emojis = ['🔥', '💡', '⭐', '✨', '🎯', '📌', '👇', '🔔'];
      formatted = emojis[Math.floor(Math * emojis.length)] + ' ' + formatted;
    }

    if (options.addTimestamps?.checked) {
      formatted += '\n\n⏱️ TIMESTAMPS:\n0:00 - Intro\n0:30 - Main Content\n1:30 - Key Takeaways\n2:00 - Outro';
    }

    if (options.addLinks?.checked) {
      formatted += '\n\n📱 FOLLOW ME:\nInstagram: @creator\nTwitter: @creator\nTikTok: @creator';
    }

    formatted += '\n\n👍 Like | 💬 Comment | 🔔 Subscribe';

    return formatted;
  }

  // ==== 6. Tag Extractor ====
  function initTagExtractor() {
    const extractBtn = document.getElementById('extract-tags');
    const input = document.getElementById('tag-input');
    const output = document.getElementById('tag-output');

    if (!extractBtn) return;

    extractBtn.addEventListener('click', function() {
      const text = input?.value || '';
      const tags = extractTags(text);

      if (output) {
        output.innerHTML = `
          <div class="flex gap-2 flex-wrap">
            ${tags.map(tag => `<span class="category-badge bg-green-100 text-green-700">#${tag}</span>`).join('')}
          </div>
          <button class="btn btn-primary copy-all-btn mt-4" data-text="${tags.map(t => '#' + t).join(' ')}">
            Copy All Tags
          </button>
        `;

        output.querySelector('.copy-all-btn')?.addEventListener('click', function() {
          window.appUtils.copyToClipboard(this.dataset.text);
          window.appUtils.showToast('Copied!');
        });
      }
    });
  }

  function extractTags(text) {
    // Find words that look like tags
    const tagMatches = text.match(/#[\w]+/g) || [];
    const tags = tagMatches.map(t => t.replace('#', ''));

    // Also extract potential keywords from text
    const words = text.toLowerCase().split(/\s+/);
    const commonWords = ['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his', 'how', 'its', 'may', 'new', 'now', 'old', 'see', 'two', 'way', 'who', 'boy', 'did', 'man', 'she', 'too'];

    words.forEach(word => {
      if (word.length > 3 && !commonWords.includes(word)) {
        if (!tags.includes(word)) tags.push(word);
      }
    });

    return [...new Set(tags)].slice(0, 20);
  }

  // ==== 7. Thumbnail Downloader ====
  function initThumbnailDownloader() {
    const downloadBtn = document.getElementById('download-thumbnail');
    const urlInput = document.getElementById('thumbnail-url');

    if (!downloadBtn) return;

    downloadBtn.addEventListener('click', function() {
      const url = urlInput?.value || '';
      const videoId = extractVideoId(url);

      if (!videoId) {
        window.appUtils.showToast('Invalid YouTube URL', 'error');
        return;
      }

      const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
      
      // Create download link
      const link = document.createElement('a');
      link.href = thumbnailUrl;
      link.download = `thumbnail-${videoId}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.appUtils.showToast('Download started!');
    });
  }

  function extractVideoId(url) {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s?]+)/,
      /youtube\.com\/shorts\/([^&\s?]+)/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  }

  // ==== 8. Video Idea Generator ====
  function initVideoIdeaGenerator() {
    const generateBtn = document.getElementById('generate-ideas');
    const nicheSelect = document.getElementById('idea-niche');

    if (!generateBtn) return;

    if (nicheSelect && data.keywords.niches) {
      Object.keys(data.keywords.niches).forEach(niche => {
        const option = document.createElement('option');
        option.value = niche;
        option.textContent = niche.charAt(0).toUpperCase() + niche.slice(1);
        nicheSelect.appendChild(option);
      });
    }

    generateBtn.addEventListener('click', function() {
      const niche = nicheSelect?.value || 'gaming';
      const ideas = generateVideoIdeas(niche, 5);
      
      const output = document.getElementById('idea-output');
      if (output) {
        output.innerHTML = ideas.map((idea, i) => `
          <div class="result-item">
            <span class="font-semibold text-primary">${i + 1}.</span> ${idea}
          </div>
        `).join('');
      }
    });
  }

  function generateVideoIdeas(niche, count) {
    const nicheData = data.keywords.niches[niche] || data.keywords.niches.gaming;
    const keywords = nicheData.keywords || [];
    const suggestions = nicheData.suggestions || [];

    const formats = [
      "How to {keyword} like a pro",
      "10 {keyword} tips you need to know",
      "{keyword} gone wrong - crazy story",
      "The ultimate {keyword} guide",
      "I tried {keyword} for 30 days - results",
      "Why {keyword} is trending in 2025",
      "Best {keyword} for beginners",
      "{keyword} vs other - which is better?",
      "Surprising {keyword} facts you didn't know",
      "Epic {keyword} compilation"
    ];

    const ideas = [];
    for (let i = 0; i < count; i++) {
      const format = formats[Math.floor(Math * formats.length)];
      const keyword = keywords[Math.floor(Math * keywords.length)] || 'this';
      ideas.push(format.replace('{keyword}', keyword));
    }

    return ideas;
  }

  // ==== 9. Keyword Organizer ====
  function initKeywordOrganizer() {
    const organizeBtn = document.getElementById('organize-keywords');
    const input = document.getElementById('keyword-input');

    if (!organizeBtn) return;

    organizeBtn.addEventListener('click', function() {
      const text = input?.value || '';
      const organized = organizeKeywords(text);
      
      const output = document.getElementById('keyword-output');
      if (output) {
        output.innerHTML = `
          <div class="mb-4">
            <h4 class="font-bold mb-2">Sorted A-Z:</h4>
            <div class="flex gap-2 flex-wrap">
              ${organized.sorted.map(k => `<span class="category-badge bg-blue-100 text-blue-700">${k}</span>`).join('')}
            </div>
          </div>
          <div class="mb-4">
            <h4 class="font-bold mb-2">Unique (${organized.unique.length}):</h4>
            <div class="flex gap-2 flex-wrap">
              ${organized.unique.map(k => `<span class="category-badge bg-green-100 text-green-700">${k}</span>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary copy-all-btn" data-text="${organized.unique.join(', ')}">
            Copy All
          </button>
        `;

        output.querySelector('.copy-all-btn')?.addEventListener('click', function() {
          window.appUtils.copyToClipboard(this.dataset.text);
          window.appUtils.showToast('Copied!');
        });
      }
    });
  }

  function organizeKeywords(text) {
    const keywords = text.split(/[\n,]+/).map(k => k.trim()).filter(k => k);
    const sorted = [...keywords].sort((a, b) => a.localeCompare(b));
    const unique = [...new Set(keywords)];

    return { sorted, unique };
  }

  // ==== 10. Script Formatter ====
  function initScriptFormatter() {
    const formatBtn = document.getElementById('format-script');
    const input = document.getElementById('script-input');

    if (!formatBtn) return;

    formatBtn.addEventListener('click', function() {
      const text = input?.value || '';
      const formatted = formatScript(text);
      
      const output = document.getElementById('script-output');
      if (output) {
        output.textContent = formatted;
      }
    });

    document.querySelectorAll('.copy-script-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const text = document.getElementById('script-output').textContent;
        window.appUtils.copyToClipboard(text);
        window.appUtils.showToast('Copied!');
      });
    });
  }

  function formatScript(text) {
    let formatted = text;

    // Add scene markers
    formatted = formatted.replace(/^(.+)$/gm, (match, line) => {
      if (line.trim().length > 0) {
        return `[${line.trim().substring(0, 50)}]`;
      }
      return line;
    });

    // Add timing suggestions
    formatted = "⏱️ SUGGESTED TIMING\n" + formatted.split('\n').filter(l => l.trim()).map((line, i) => {
      const time = Math.floor(i * 30 / 60) + ':' + String(i * 30 % 60).padStart(2, '0');
      return `${time} ${line}`;
    }).join('\n');

    return formatted;
  }

  // ==== 11. Hook Generator ====
  function initHookGenerator() {
    const generateBtn = document.getElementById('generate-hooks');
    const nicheSelect = document.getElementById('hook-niche');
    const styleSelect = document.getElementById('hook-style');

    if (!generateBtn) return;

    if (nicheSelect && data.hooks.variables) {
      data.hooks.variables.niches?.forEach(niche => {
        const option = document.createElement('option');
        option.value = niche.toLowerCase().replace(/\s/g, '');
        option.textContent = niche;
        nicheSelect.appendChild(option);
      });
    }

    if (styleSelect && data.hooks.hooks) {
      Object.keys(data.hooks.hooks).forEach(style => {
        const option = document.createElement('option');
        option.value = style;
        option.textContent = style.charAt(0).toUpperCase() + style.slice(1);
        styleSelect.appendChild(option);
      });
    }

    generateBtn.addEventListener('click', function() {
      const niche = nicheSelect?.value || 'youtube';
      const style = styleSelect?.value || 'curiosity';
      const hooks = generateHooks(niche, style, 5);
      
      const output = document.getElementById('hook-output');
      if (output) {
        output.innerHTML = hooks.map((hook, i) => `
          <div class="result-item flex-between">
            <span>${hook}</span>
            <button class="btn-sm btn-outline copy-btn" data-text="${hook.replace(/"/g, '&quot;')}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </button>
          </div>
        `).join('');

        output.querySelectorAll('.copy-btn').forEach(btn => {
          btn.addEventListener('click', function() {
            window.appUtils.copyToClipboard(this.dataset.text);
            window.appUtils.showToast('Copied!');
          });
        });
      }
    });
  }

  function generateHooks(niche, style, count) {
    const templates = data.hooks.hooks[style] || data.hooks.hooks.curiosity || [];
    const vars = data.hooks.variables || {};
    
    const hooks = [];
    for (let i = 0; i < count; i++) {
      const template = templates[Math.floor(Math.random() * templates.length)] || '';
      let hook = template;

      hook = hook.replace(/\$\{niche\}/g, () => randomItem(vars.niches || ['YouTube']));
      hook = hook.replace(/\$\{topic\}/g, () => randomItem(vars.topics || ['YouTube']));
      hook = hook.replace(/\$\{adjective\}/g, () => randomItem(vars.adjectives || ['ultimate']));
      hook = hook.replace(/\$\{verb\}/g, () => randomItem(vars.verbs || ['grow']));
      hook = hook.replace(/\$\{time\}/g, () => randomItem(vars.times || ['30 days']));
      hook = hook.replace(/\$\{number\}/g, () => randomItem(vars.numbers || ['10']));
      hook = hook.replace(/\$\{metric\}/g, () => randomItem(vars.metrics || ['views']));
      hook = hook.replace(/\$\{percentage\}/g, () => randomItem(vars.percentages || ['100%']));

      hooks.push(hook);
    }

    return hooks;
  }

  // ==== 12. Shorts Caption Maker ====
  function initShortsCaptionMaker() {
    const generateBtn = document.getElementById('generate-caption');
    const textInput = document.getElementById('caption-text');
    const styleSelect = document.getElementById('caption-style');

    if (!generateBtn) return;

    if (styleSelect && data.captions.styles) {
      Object.keys(data.captions.styles).forEach(style => {
        const option = document.createElement('option');
        option.value = style;
        option.textContent = data.captions.styles[style].name;
        styleSelect.appendChild(option);
      });
    }

    generateBtn.addEventListener('click', function() {
      const text = textInput?.value || '';
      const style = styleSelect?.value || 'bold';
      const caption = generateCaption(text, style);
      
      const output = document.getElementById('caption-output');
      if (output) {
        output.textContent = caption;
      }
    });

    document.querySelectorAll('.copy-caption-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const text = document.getElementById('caption-output').textContent;
        window.appUtils.copyToClipboard(text);
        window.appUtils.showToast('Copied!');
      });
    });
  }

  function generateCaption(text, style) {
    const styles = data.captions.styles || {};
    const templates = data.captions.templates || {};
    const effects = data.captions.effects || {};

    let formatted = text;

    // Apply style
    const styleConfig = styles[style];
    if (styleConfig) {
      if (style === 'bold') {
        formatted = formatted.toUpperCase();
      } else if (style === 'emoji') {
        const emojis = ['🔥', '✨', '💡', '⚡', '🎯'];
        formatted = emojis[Math.floor(Math * emojis.length)] + ' ' + formatted;
      } else if (style === 'question') {
        formatted = '🤔 ' + formatted.replace(/\./g, '?');
      } else if (style === 'callout') {
        formatted = formatted.split('').join(' ').toUpperCase();
      }
    }

    // Add intro
    const intro = templates.intro?.[Math.floor(Math * templates.intro.length)] || '';
    const body = templates.body?.[Math.floor(Math * templates.body.length)] || '';
    const cta = templates.cta?.[Math.floor(Math * templates.cta.length)] || '';
    const hashtags = data.captions.hashtags?.slice(0, 5).join(' ') || '';

    return `${intro}\n\n${formatted}\n\n${cta}\n\n${hashtags}`;
  }

  // Array random helper
  function randomItem(arr) {
    return arr[Math.floor(Math * arr.length)];
  }

  // Initialize
  loadData();

})();