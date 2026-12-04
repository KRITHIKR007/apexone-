import type { ReactNode } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import MobileActions from '@/components/MobileActions';

/** Shared frame for every page: navigation, content above the backdrop, footer. */
export default function SiteShell({ children }: { children: ReactNode }) {
    return (
        <>
            <Navigation />
            <main className="relative min-h-screen bg-canvas">{children}</main>
            <Footer />
            <MobileActions />
        </>
    );
}
