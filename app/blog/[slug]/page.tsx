import BlogPostClient from './BlogPostClient';
import type { Metadata } from 'next';
import { POSTS } from '../posts';

const blogMetaMap: Record<string, { title: string; description: string; category: string; author: string }> = Object.fromEntries(
    Object.values(POSTS).map((p) => [p.slug, { title: p.title, description: p.description, category: p.category, author: p.author }])
);

export function generateStaticParams() {
    return Object.keys(POSTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const resolvedParams = await params;
    const slug = resolvedParams?.slug;
    const meta = blogMetaMap[slug];

    if (!meta) {
        return {
            title: "Insights | ApexOne Studios Blog",
            description: "Explore the ApexOne Studios Intelligence Hub.",
        };
    }

    return {
        title: `${meta.title} | ApexOne Studios`,
        description: meta.description,
        authors: [{ name: meta.author }],
        alternates: {
            canonical: `https://apexonestudio.com/blog/${slug}`,
        },
        openGraph: {
            title: meta.title,
            description: meta.description,
            type: "article",
            url: `https://apexonestudio.com/blog/${slug}`,
            siteName: "ApexOne Studios",
            images: ["/logo.png"],
        },
        twitter: {
            card: "summary_large_image",
            title: meta.title,
            description: meta.description,
            images: ["/logo.png"],
        },
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    return <BlogPostClient slug={resolvedParams?.slug} />;
}
