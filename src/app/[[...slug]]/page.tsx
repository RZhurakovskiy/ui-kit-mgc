import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DOCS } from '@/registry';
import { PageView } from '@/components/PageView';

type Params = { slug?: string[] };

const toRoute = (slug?: string[]) => '/' + (slug ?? []).join('/');

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return DOCS.pages.map((p) => ({ slug: p.route === '/' ? [] : p.route.slice(1).split('/') }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = DOCS.byRoute(toRoute(slug));
  if (!page) return {};
  return { title: page.route === '/' ? 'MGC Glass · UI-кит для MES' : page.title };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const route = toRoute(slug);
  if (!DOCS.byRoute(route)) notFound();
  return <PageView route={route} />;
}
