import type {ReactNode} from 'react';
import { cn } from "@site/src/lib/utils"
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import ThemedImage from '@theme/ThemedImage';
import { Button } from '@site/src/components/ui/button';

function HomepageHeader() {
  // const {siteConfig} = useDocusaurusContext();
  return (
    <header className={cn('contain clearfix')}>
      <div className={cn('flex flex-col items-center gap-2')}>
        <ThemedImage 
          className='header-logo'
          alt='Bridge onboarding logo'
          sources={{
            light: 'img/logo/logo-horizontal.png',
            dark: 'img/logo/logo-horizontal-dark.png',
          }}
        />
        <h1 className='text-center'>Bridge</h1>

        {/* two buttons: Documentation | Sign up */}
        <div
          className="flex gap-6 scale-[1.15] mt-3"
        >
          <Link to="/docs/intro">
            <Button variant="outline">Read the Docs</Button>
          </Link>
          <Link to="/">
            <Button>Sign up</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="desc">
      <HomepageHeader />
    </Layout>
  );
}
