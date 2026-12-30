import { FeedEntry, Project, Service, CaseStudy, Post } from './models';
import { COLLECTION_ROLES } from './roles';

// publicFilter: extra conditions for the public API (on top of publish_at <= now)
// publicSelect: fields hidden from the public API
export const COLLECTIONS = {
  feed: { model: FeedEntry, roles: COLLECTION_ROLES.feed, sort: { pinned: -1, publish_at: -1 } },
  projects: { model: Project, roles: COLLECTION_ROLES.projects, sort: { created_at: -1 } },
  services: { model: Service, roles: COLLECTION_ROLES.services, sort: { sort_order: 1, created_at: 1 } },
  'case-studies': { model: CaseStudy, roles: COLLECTION_ROLES['case-studies'], sort: { created_at: -1 } },
  posts: {
    model: Post, roles: COLLECTION_ROLES.posts, sort: { pinned: -1, publish_at: -1 },
    publicFilter: { status: 'published' }, publicSelect: '-body',
  },
};

const PROTECTED = ['id', '_id', 'created_at', 'updated_at', 'created_by', '__v'];

// Drops fields a client must never set, and turns "a, b, c" into ['a','b','c'] for list fields.
export function cleanBody(body) {
  const out = { ...(body || {}) };
  PROTECTED.forEach(k => delete out[k]);
  for (const k of ['tags', 'sites']) {
    if (typeof out[k] === 'string') out[k] = out[k].split(',').map(s => s.trim()).filter(Boolean);
  }
  // An empty slug means "no slug" (case studies); never store ''.
  if (out.slug === '') delete out.slug;
  return out;
}
