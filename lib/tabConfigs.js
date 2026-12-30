// What each admin tab manages. CrudTab turns one of these into a list + add/edit form.
// Field types: text | textarea | select | number | datetime | tags | image | checkbox
// A field with `group: 'SEO'` is shown inside the collapsible SEO box.

const SEO_FIELDS = (what) => [
  { name: 'seo.meta_title', label: 'SEO title', type: 'text', max: 60, group: 'SEO', placeholder: 'Shown in Google results. Leave empty to use the title.' },
  { name: 'seo.meta_description', label: 'SEO description', type: 'textarea', rows: 2, max: 160, group: 'SEO', placeholder: `One or two sentences that make someone click. Leave empty to use the ${what}.` },
  { name: 'seo.og_image', label: 'Social share image URL (1200×630 is ideal)', type: 'text', group: 'SEO', placeholder: 'https://...' },
  { name: 'seo.canonical_url', label: 'Canonical URL (only if this content also lives somewhere else)', type: 'text', group: 'SEO', placeholder: 'https://...' },
  { name: 'seo.noindex', label: 'Hide from Google (noindex)', type: 'checkbox', group: 'SEO' },
];

const PUBLISH = { name: 'publish_at', label: 'Publish at (schedule for later, or leave as now)', type: 'datetime' };
const TAGS = { name: 'tags', label: 'Tags (comma separated)', type: 'tags', placeholder: 'e.g. seo, lagos, case-study' };

export const TAB_CONFIGS = {
  Feed: {
    endpoint: '/api/data/feed', noun: 'feed entry',
    fields: [
      { name: 'platform', label: 'Platform', type: 'select', options: [['x', 'X'], ['linkedin', 'LinkedIn'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['youtube', 'YouTube'], ['github', 'GitHub'], ['blog', 'Blog']], half: true },
      { ...PUBLISH, half: true },
      { name: 'url', label: 'Post URL (X, Instagram, TikTok and YouTube links can be embedded on the site)', type: 'text', required: true, placeholder: 'https://...' },
      { name: 'caption', label: 'Caption', type: 'textarea', rows: 3 },
      TAGS,
      { name: 'image_url', label: 'Image (optional)', type: 'image', folder: 'feed' },
      { name: 'pinned', label: 'Pin to the top (keep to one or two entries)', type: 'checkbox' },
    ],
    title: i => i.caption || i.url,
    subtitle: i => i.url,
    meta: i => [i.platform, ...(i.tags || [])],
  },

  Projects: {
    endpoint: '/api/data/projects', noun: 'project',
    fields: [
      { name: 'slug', label: 'Slug (becomes slug.cipherpr.live)', type: 'text', required: true, half: true, placeholder: 'e.g. cipherstream' },
      { name: 'name', label: 'Name', type: 'text', required: true, half: true },
      { name: 'description', label: 'Description', type: 'textarea', rows: 2 },
      { name: 'icon', label: 'Lucide icon name', type: 'text', half: true, placeholder: 'e.g. radio' },
      { name: 'status', label: 'Status', type: 'select', options: [['building', 'Building'], ['live', 'Live']], half: true },
      { name: 'target_url', label: "Target URL (where it's actually deployed)", type: 'text', required: true, placeholder: 'https://...' },
      TAGS, PUBLISH,
      ...SEO_FIELDS('description'),
    ],
    title: i => i.name,
    subtitle: i => `${i.slug}.cipherpr.live · ${i.description || ''}`,
    meta: i => [i.status, ...(i.tags || [])],
    viewUrl: i => `https://${i.slug}.cipherpr.live`,
    footnote: 'The cipherpr.live Worker reads this list, so a new project here gets its own subdomain automatically. The SEO box is applied to that subdomain’s page by the Worker.',
  },

  Services: {
    endpoint: '/api/data/services', noun: 'service',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, half: true },
      { name: 'icon', label: 'Lucide icon name', type: 'text', half: true, placeholder: 'e.g. megaphone' },
      { name: 'description', label: 'Description', type: 'textarea', rows: 2 },
      { name: 'includes', label: 'Includes (short line, e.g. "sponsor targeting, deck design")', type: 'text' },
      { name: 'sort_order', label: 'Sort order (lower shows first)', type: 'number', half: true },
      { ...PUBLISH, half: true },
    ],
    title: i => i.name,
    subtitle: i => i.description,
    meta: i => [i.includes],
    footnote: 'Services show as one list on cipherpr.tech, so they have no SEO box of their own. The page itself carries the SEO.',
  },

  'Case Studies': {
    endpoint: '/api/data/case-studies', noun: 'case study', slugFrom: 'title', slugRequired: false,
    fields: [
      { name: 'client_tag', label: 'Client / project tag', type: 'text', required: true, half: true, placeholder: 'e.g. LASU Connect' },
      { name: 'title', label: 'Title', type: 'text', required: true, half: true },
      { name: 'slug', label: 'Page address (blog.cipherpr.me/work/…). Leave empty for no page of its own.', type: 'text', placeholder: 'e.g. lasu-connect' },
      { name: 'summary', label: 'Summary', type: 'textarea', rows: 3 },
      { name: 'stat_label_1', label: 'Stat 1 label', type: 'text', half: true, placeholder: 'e.g. attendees' },
      { name: 'stat_value_1', label: 'Stat 1 value', type: 'text', half: true, placeholder: 'e.g. 500+' },
      { name: 'stat_label_2', label: 'Stat 2 label', type: 'text', half: true },
      { name: 'stat_value_2', label: 'Stat 2 value', type: 'text', half: true },
      { name: 'link_url', label: 'Link (project URL, optional)', type: 'text', placeholder: 'https://...' },
      TAGS,
      { name: 'image_url', label: 'Image (optional)', type: 'image', folder: 'case-studies' },
      PUBLISH,
      ...SEO_FIELDS('summary'),
    ],
    title: i => i.title,
    subtitle: i => i.summary,
    meta: i => [i.client_tag, ...(i.tags || [])],
    viewUrl: i => (i.slug ? `https://blog.cipherpr.me/work/${i.slug}` : null),
  },

  Blog: {
    endpoint: '/api/data/posts', noun: 'post', slugFrom: 'title', slugRequired: true,
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'slug', label: 'Address (blog.cipherpr.me/…). Filled from the title if empty.', type: 'text', half: true, placeholder: 'e.g. what-qa-taught-me' },
      { name: 'status', label: 'Status', type: 'select', options: [['draft', 'Draft (not public)'], ['published', 'Published']], half: true },
      { name: 'excerpt', label: 'Excerpt (shown in the blog list; also the fallback description)', type: 'textarea', rows: 2, max: 400 },
      { name: 'body', label: 'Body (Markdown). A line containing only a YouTube, Vimeo, X, Instagram or TikTok link becomes an embed.', type: 'textarea', rows: 16, required: true },
      TAGS,
      { name: 'cover_image', label: 'Cover image (optional)', type: 'image', folder: 'blog' },
      { name: 'author', label: 'Author', type: 'text', half: true },
      { ...PUBLISH, half: true },
      { name: 'pinned', label: 'Pin to the top of the blog (keep to one post)', type: 'checkbox' },
      ...SEO_FIELDS('excerpt'),
    ],
    defaults: { author: 'Daniel Savior Ozoemena' },
    title: i => i.title,
    subtitle: i => `/${i.slug}${i.excerpt ? ' · ' + i.excerpt : ''}`,
    meta: i => [...(i.tags || [])],
    viewUrl: i => (i.status === 'published' ? `https://blog.cipherpr.me/${i.slug}` : null),
    footnote: 'Status “Published” plus a future publish time = scheduled. It goes live by itself at that time.',
  },
};
