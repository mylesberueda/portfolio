import NextLink from 'next/link';

import { LINKS } from '@/lib/links';

import Section from './section';

export function Links() {
  return (
    <Section id='links' title='LINKS.'>
      <div className='flex w-full flex-col gap-4'>
        <span className='italic'>🌐 other places you can find me on the internet</span>
        <div className='flex flex-col gap-2 md:flex-row md:gap-4'>
          <Link href={LINKS.github} title='github' />
          <Link href={LINKS.linkedin} title='linkedin' />
          <Link href={LINKS.email} title='email' />
          <Link href={LINKS.bsky} title='bluesky' />
          <Link rel='me' href={LINKS.mastodon} title='mastodon' />
          <Link rel='me' href={LINKS.calendly} title='calendly' />
        </div>
      </div>
    </Section>
  );
}

export default Links;

interface LinkProps {
  href: string;
  title: string;
  rel?: string;
}

const Link = ({ href, title, rel }: LinkProps) => {
  return (
    <NextLink rel={rel} href={href} className='hover:text-primary' target='_blank'>
      <h2 className='text-2xl'>{title}</h2>
    </NextLink>
  );
};
