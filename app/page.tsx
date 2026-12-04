'use client';

import SiteShell from '@/components/story/SiteShell';
import StoryRail from '@/components/home/StoryRail';
import Prologue from '@/components/home/Prologue';
import StackMarquee from '@/components/home/StackMarquee';
import CoreStory from '@/components/home/CoreStory';
import TheStack from '@/components/home/TheStack';
import Principles from '@/components/home/Principles';
import Evolution from '@/components/home/Evolution';
import Partnership from '@/components/home/Partnership';
import Journey from '@/components/home/Journey';
import Method from '@/components/home/Method';
import Proof from '@/components/home/Proof';
import Promise from '@/components/home/Promise';
import Questions from '@/components/home/Questions';
import Epilogue from '@/components/home/Epilogue';
import ChapterOpener from '@/components/home/ChapterOpener';

export default function Home() {
    return (
        <>
            <StoryRail />
            <SiteShell>
                <Prologue />
                <ChapterOpener
                    number="01"
                    title="The Vision"
                    statement="We believe growth should be engineered. So we built an operating system that predicts revenue, automates execution, and scales net profit, with zero headcount added."
                    emphasis={['engineered', 'net', 'profit']}
                />
                <StackMarquee />
                <CoreStory />
                <ChapterOpener
                    number="03"
                    title="The Standard"
                    statement="One sovereign contract. Growth OS, Golden Goose, and CIIP Enclave in a single private deployment, backed by our 90-Day Net Margin Guarantee."
                    emphasis={['90-Day', 'Net', 'Margin', 'Guarantee']}
                />
                <TheStack />
                <Principles />
                <ChapterOpener
                    number="04"
                    title="The Transformation"
                    tone="dark"
                    accent="#30d158"
                    statement="The Apex Way turns every growth system into a self-optimizing engine: intelligence that alerts you, one source of truth, and metrics that speak in net profit."
                    emphasis={['self-optimizing', 'engine']}
                />
                <Evolution />
                <Partnership />
                <ChapterOpener
                    number="05"
                    title="The First 90 Days"
                    statement="From the first audit to a fully autonomous operation, your target ROI is verified inside 90 days."
                    emphasis={['verified', '90', 'days']}
                />
                <Journey />
                <Method />
                <ChapterOpener
                    number="06"
                    title="The Proof"
                    tone="dark"
                    statement="Our results read like a P&L, because they are one. +312% net profit. 6.4x ROAS. -40% CAC."
                    emphasis={['+312%', '6.4x', '-40%']}
                />
                <Proof />
                <Promise />
                <ChapterOpener
                    number="07"
                    title="Your Chapter"
                    statement="Every partnership begins with one conversation and a complimentary audit. The next chapter is yours to write."
                    emphasis={['yours']}
                />
                <Questions />
                <Epilogue />
            </SiteShell>
        </>
    );
}
