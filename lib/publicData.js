import { connectDB } from './db';
import { Post, CaseStudy } from './models';

const norm = d => {
  const o = JSON.parse(JSON.stringify(d));
  o.id = o._id; delete o._id; delete o.__v; delete o.created_by;
  return o;
};
const live = () => ({ status: 'published', publish_at: { $lte: new Date() } });

export async function listPosts({ tag, limit = 60, pinFirst = true } = {}) {
  await connectDB();
  const q = live();
  if (tag) q.tags = tag;
  const docs = await Post.find(q).select('-body').sort(pinFirst ? { pinned: -1, publish_at: -1 } : { publish_at: -1 }).limit(limit).lean();
  return docs.map(norm);
}

export async function getPost(slug) {
  await connectDB();
  const doc = await Post.findOne({ slug, ...live() }).lean();
  return doc ? norm(doc) : null;
}

export async function listTags() {
  await connectDB();
  const rows = await Post.aggregate([
    { $match: live() }, { $unwind: '$tags' },
    { $group: { _id: '$tags', n: { $sum: 1 } } }, { $sort: { n: -1, _id: 1 } },
  ]);
  return rows.map(r => ({ tag: r._id, count: r.n }));
}

export async function listCaseStudySlugs() {
  await connectDB();
  const docs = await CaseStudy.find({ slug: { $exists: true, $ne: null }, publish_at: { $lte: new Date() }, 'seo.noindex': { $ne: true } })
    .select('slug updated_at publish_at').lean();
  return docs.map(norm);
}

export async function getCaseStudy(slug) {
  await connectDB();
  const doc = await CaseStudy.findOne({ slug, publish_at: { $lte: new Date() } }).lean();
  return doc ? norm(doc) : null;
}
