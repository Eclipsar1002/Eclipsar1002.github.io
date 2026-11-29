import { getCollection } from 'astro:content';
import { cleanContentSlug } from '../config/i18n';
import { getEntryTitle } from './content';

export async function getPublishedBlogPosts() {
	return (await getCollection('blog'))
		.filter((post) => !post.data.draft)
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}

export async function getBlogPostPaths(locale: 'zh' | 'en') {
	const posts = await getPublishedBlogPosts();
	const basePath = locale === 'en' ? '/en/blog' : '/blog';
	const getSlug = (id: string) => locale === 'en' ? cleanContentSlug(id) : id;

	function toLink(post: (typeof posts)[number] | undefined) {
		if (!post) return undefined;
		return { href: `${basePath}/${getSlug(post.id)}`, title: getEntryTitle(post) };
	}

	return posts.map((post, index) => ({
		params: { slug: getSlug(post.id) },
		props: { post, previous: toLink(posts[index - 1]), next: toLink(posts[index + 1]) },
	}));
}
