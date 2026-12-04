import type { Metadata } from 'next';
import LegalLayout, { LegalContactCard } from '@/components/story/LegalLayout';

export const metadata: Metadata = {
    title: "Terms of Service | ApexOne Studios",
    description: "Terms of service and master service agreement for utilizing the ApexOne Cognitive Engine and enterprise AI OS.",
    alternates: {
        canonical: 'https://apexonestudio.com/legal/terms',
    },
};

export default function TermsPage() {
    return (
        <LegalLayout
            label="Master Agreement"
            title="Terms of Service"
            subtitle="The foundation of our partnership on the ApexOne Cognitive Engine."
            palette={['#4f8cff', '#a78bfa']}
            highlights={[
                { title: 'License Grant', text: 'Non-exclusive, revocable license to access our AI platforms.' },
                { title: 'IP Rights', text: 'You own your data. We own the AI models and platform code.' },
                { title: 'Fair Use', text: 'Lawful, respectful business use that keeps the platform strong for every customer.' }
            ]}
            meta={
                <>
                    <span>Version 2.1 · Effective Jan 1, 2026</span>
                    <span className="text-duo">APX-TOS-GLOBAL</span>
                </>
            }
        >
            <p className="lead">
                These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement between you (&quot;Customer&quot;, &quot;User&quot;) and ApexOne Studios (&quot;ApexOne&quot;) governing your access to and use of our AI software, platforms, and services.
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>By registering for, accessing, or using the ApexOne services, you agree to be bound by these Terms. If you are entering into this agreement on behalf of a company or other legal entity, you represent that you have the authority to bind such entity.</p>

            <h2>2. Services &amp; License</h2>
            <p>Subject to your compliance with these Terms and payment of applicable fees, ApexOne grants you a limited, non-exclusive, non-transferable, revocable right to access and use our:</p>
            <ul>
                <li><strong>Growth OS:</strong> For marketing automation and revenue intelligence.</li>
                <li><strong>CIIP Platform:</strong> For corporate intelligence and telemetry.</li>
                <li><strong>Enterprise OS:</strong> For large-scale organizational management.</li>
            </ul>

            <h2>3. User Obligations</h2>
            <p>You agree to:</p>
            <ul>
                <li>Provide accurate and current information during registration.</li>
                <li>Maintain the security of your account credentials.</li>
                <li>Use the services only for lawful business purposes.</li>
                <li>Not reverse engineer, decompile, or attempt to extract the source code or underlying algorithms of the ApexOne platform.</li>
            </ul>

            <h2>4. Fees and Payment</h2>
            <p>Service fees are billed in advance on a monthly or annual basis. All payment obligations are non-cancelable and fees paid are non-refundable, except as expressly provided in a separate Service Level Agreement (SLA). Failure to pay may result in suspension of services.</p>

            <h2>5. Intellectual Property</h2>
            <ul>
                <li><strong>ApexOne IP:</strong> We retain all rights, title, and interest in our platform, AI models, algorithms, and documentation.</li>
                <li><strong>Customer Data:</strong> You retain all rights to the data you upload or connect to our services. You grant us a license to use this data solely to provide and improve the services for you.</li>
            </ul>

            <h2>6. AI &amp; Predictive Nature</h2>
            <p>Our services utilize advanced Artificial Intelligence to provide predictions and insights. You acknowledge that:</p>
            <ul>
                <li>AI predictions are probabilistic and may not perfectly forecast future outcomes.</li>
                <li>ApexOne does not guarantee specific revenue results or financial outcomes.</li>
                <li>You maintain final decision-making authority for all business actions taken based on our insights.</li>
            </ul>

            <h2>7. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, ApexOne shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.</p>

            <h2>8. Termination</h2>
            <p>We may terminate or suspend your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>

            <h2>9. Governing Law</h2>
            <p>These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.</p>

            <LegalContactCard title="Contact Legal Team">
                <p>
                    For legal inquiries, please contact <a href="mailto:legal@apexonestudio.com" className="text-aurora font-semibold">legal@apexonestudio.com</a>.
                </p>
            </LegalContactCard>
        </LegalLayout>
    );
}
