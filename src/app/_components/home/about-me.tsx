import cn from 'classnames';

import Section from './section';

export function AboutMe() {
  return (
    <Section id='about-me' title='ABOUT ME.'>
      <div className='flex w-full flex-col gap-4'>
        <span className='italic'>🏄 a little bit about who i am</span>
        <div className='grid grid-cols-6 items-start justify-start gap-8 transition-all'>
          <p className={cn('leading-relaxed tracking-wide', 'order-1', 'col-span-6 lg:col-span-5')}>
            🌊 I'm Myles, and I've been working as a software developer since 2019. I started out in IT support and got
            into development by building an internal app that my office ended up adopting. These days I'm acting as a
            team lead, on Workforce, building agentic systems for the enterprise. In my spare time, I'm either building
            one of my many toy projects, or I'm outdoors golfing, gardening, or just hanging out at the beach.
            <br />
            <br />
            I'm confident building for AI and integrating them with your data sources to give the agent the best chance
            of being useful to the end-user, but I don't just specialize in agentic solutions. I'm a startup engineer at
            heart: I love building solutions from the ground up, moving quickly, and discovering novel solutions to real
            problems. I'm always excited to learn about new opportunities - reach out if you're interested in working
            together.
          </p>
          <div
            className={cn(
              'order-4 col-span-4 col-start-2 aspect-square',
              'md:col-span-2 md:col-start-3',
              'lg:order-1 lg:col-span-1 lg:col-start-auto',
            )}>
            <div
              className={cn(
                'h-full w-full rounded-full',
                'bg-center bg-cover bg-no-repeat',
                'rounded-full ring ring-primary',
                'transition-all',
              )}
              style={{ backgroundImage: 'url("/assets/main/momo-duck.jpg")' }}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default AboutMe;
