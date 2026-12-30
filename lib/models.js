import mongoose from 'mongoose';

const { Schema } = mongoose;

// Documents go out to the browser as plain JSON with `id` (not `_id`) and snake_case
// timestamps, so the admin UI and the public sites get stable field names.
const base = {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  toJSON: {
    versionKey: false,
    transform: (_doc, ret) => {
      ret.id = String(ret._id);
      delete ret._id;
      delete ret.password_hash;
      delete ret.failed_attempts;
      delete ret.locked_until;
      return ret;
    },
  },
};

export const ROLE_LIST = ['super_admin', 'admin', 'blog_editor', 'work_editor'];

const userSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password_hash: { type: String, required: true },
  role: { type: String, enum: ROLE_LIST, default: 'admin' },
  active: { type: Boolean, default: true },
  failed_attempts: { type: Number, default: 0 },
  locked_until: { type: Date, default: null },
}, base);

// SEO fields. Empty = fall back to the item's own title/summary/image.
const seo = {
  meta_title: { type: String, default: '', maxlength: 120 },
  meta_description: { type: String, default: '', maxlength: 320 },
  canonical_url: { type: String, default: '' },
  og_image: { type: String, default: '' },
  noindex: { type: Boolean, default: false },
};

export const RESERVED_SLUGS = ['api', 'admin', 'blog', 'tag', 'work', 'rss', 'sitemap', 'robots', 'login', 'feed', 'search', 'about'];
const notReserved = v => !RESERVED_SLUGS.includes(v);

const tags = { type: [String], default: [] };   // for filters / SEO on the public sites
const sites = { type: [String], default: [] };  // which site shows it: me | tech | live (empty = all)

const feedSchema = new Schema({
  platform: { type: String, required: true, trim: true },
  url: { type: String, required: true, trim: true },
  caption: { type: String, default: '' },
  image_url: { type: String, default: null },
  tags, sites,
  posted_at: { type: Date, default: Date.now },
  pinned: { type: Boolean, default: false },
  publish_at: { type: Date, default: Date.now, index: true },
  created_by: { type: Schema.Types.ObjectId, ref: 'User' },
}, base);

const projectSchema = new Schema({
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9-]+$/ },
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  icon: { type: String, default: '' },
  target_url: { type: String, required: true, trim: true },
  status: { type: String, enum: ['building', 'live'], default: 'building' },
  tags,
  seo,
  publish_at: { type: Date, default: Date.now, index: true },
  created_by: { type: Schema.Types.ObjectId, ref: 'User' },
}, base);

const serviceSchema = new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  includes: { type: String, default: '' },
  icon: { type: String, default: '' },
  sort_order: { type: Number, default: 0 },
  publish_at: { type: Date, default: Date.now, index: true },
  created_by: { type: Schema.Types.ObjectId, ref: 'User' },
}, base);

const caseStudySchema = new Schema({
  client_tag: { type: String, required: true, trim: true },
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true, sparse: true, lowercase: true, trim: true, match: /^[a-z0-9-]+$/, validate: notReserved },
  summary: { type: String, default: '' },
  stat_label_1: { type: String, default: '' }, stat_value_1: { type: String, default: '' },
  stat_label_2: { type: String, default: '' }, stat_value_2: { type: String, default: '' },
  link_url: { type: String, default: '' },
  image_url: { type: String, default: null },
  tags, sites,
  seo,
  publish_at: { type: Date, default: Date.now, index: true },
  created_by: { type: Schema.Types.ObjectId, ref: 'User' },
}, base);

const postSchema = new Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9-]+$/, validate: notReserved },
  excerpt: { type: String, default: '', maxlength: 400 },
  body: { type: String, default: '' },             // Markdown. A line that is only a YouTube/X/Instagram/TikTok/Vimeo link becomes an embed.
  cover_image: { type: String, default: '' },
  author: { type: String, default: 'Daniel Savior Ozoemena' },
  tags,
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  pinned: { type: Boolean, default: false },
  publish_at: { type: Date, default: Date.now, index: true },
  seo,
  created_by: { type: Schema.Types.ObjectId, ref: 'User' },
}, base);

const m = (name, schema, coll) => mongoose.models[name] || mongoose.model(name, schema, coll);

export const User = m('User', userSchema, 'users');
export const FeedEntry = m('FeedEntry', feedSchema, 'feed_entries');
export const Project = m('Project', projectSchema, 'projects');
export const Service = m('Service', serviceSchema, 'services');
export const CaseStudy = m('CaseStudy', caseStudySchema, 'case_studies');
export const Post = m('Post', postSchema, 'posts');
