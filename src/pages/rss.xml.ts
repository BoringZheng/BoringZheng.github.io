import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../site.config';
import { getAllPosts, getPostUrl } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getAllPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.isPrivate
        ? '该文章已加密保护，请访问原页面输入密码阅读。'
        : post.data.description,
      link: getPostUrl(post),
    })),
  });
}
