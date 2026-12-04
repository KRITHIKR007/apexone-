import type { Metadata } from 'next';
import LegalLayout, { LegalContactCard } from '@/components/story/LegalLayout';

export const metadata: Metadata = {
    title: "Privacy Policy | ApexOne Studios",
    description: "Our commitment to data privacy, zero-retention AI protocols, and enterprise data sovereignty.",
    alternates: {
        canonical: 'https://apexonestudio.com/legal/privacy',
    },
};

export default function PrivacyPage() {
    return (
        <LegalLayout
            label="Legal Document"
            title="Privacy Policy"
            subtitle="Transparent, secure, and respectful. We believe your data belongs to you."
            palette={['#34d399', '#4f8cff']}
            highlights={[
                { title: 'Encrypted', text: 'Your data is encrypted at rest and in transit using military-grade standards.' },
                { title: 'Your Data Stays Yours', text: 'Your proprietary data is used exclusively for your organization, never to train models for other customers.' },
                { title: 'PCI-DSS', text: 'Payments are processed securely via top-tier compliant providers.' }
            ]}
            meta={
                <>
                    <span>Version 2.0 · Effective: Jan 1, 2026</span>
                    <span className="flex items-center gap-2 text-growth">
                        Live Document
                    </span>
                </>
            }
        >
            <p className="lead">
                At ApexOne Studios (&quot;ApexOne&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), safeguarding the confidentiality and integrity of your enterprise data is our highest priority. This Privacy Policy details how we collect, use, disclose, and secure your information when you access our AI-powered operating systems and services.
            </p>

            <h2>1. Information We Collect</h2>
            <p>We collect information to provide and optimize our intelligent services:</p>
            <ul>
                <li><strong>Account Information:</strong> Name, corporate email address, company name, phone number, and authentication credentials.</li>
                <li><strong>Operational Data:</strong> Data you connect to our ecosystem (marketing campaigns, CRM records, financial ledgers) for analysis by CIIP and Enterprise OS.</li>
                <li><strong>Usage Telemetry:</strong> Logs, device information, IP addresses, and interaction patterns within our console to improve system performance and security.</li>
                <li><strong>Payment Information:</strong> Billing addresses and payment method details (processed securely by our PCI-DSS compliant payment partners).</li>
            </ul>

            <h2>2. How We Use Your Data</h2>
            <p>Your data fuels the cognitive engines of ApexOne. We use it to:</p>
            <ul>
                <li>Deploy, maintain, and secure our platforms (Growth OS, CIIP, Enterprise OS).</li>
                <li>Generate real-time intelligence, predictions, and automated actions as requested by you.</li>
                <li>Detect and prevent fraud, security breaches, and unauthorized access.</li>
                <li>Comply with legal obligations and enforce our Terms of Service.</li>
            </ul>

            <div className="not-prose my-10 p-7 rounded-2xl border-l-4 border-aurora bg-aurora/[0.06]">
                <p className="font-semibold text-ink mb-2">Commitment to Data Sovereignty</p>
                <p className="text-sm text-ink/80 leading-relaxed">
                    ApexOne does <strong className="text-ink">not</strong> use your proprietary business data to train our foundational models for other customers. Your enterprise intelligence remains isolated and confidential to your organization. This is a hard-coded principle in our architecture.
                </p>
            </div>

            <h2>3. Data Sharing and Disclosure</h2>
            <p>We do not sell your personal data. We strictly limit disclosure to:</p>
            <ul>
                <li><strong>Service Providers:</strong> Cloud infrastructure providers (e.g., AWS), payment processors (e.g., Stripe), and security vendors who assist in service delivery, bound by strict confidentiality agreements.</li>
                <li><strong>Legal Compliance:</strong> When required by law, subpoena, or to protect the vital interests of our users or the public.</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets, subject to confidentiality requirements.</li>
            </ul>

            <h2>4. Data Retention</h2>
            <p>We retain your data only as long as necessary to fulfill the purposes outlined in this policy or as required by law. When data is no longer needed, we securely delete or anonymize it.</p>

            <h2>5. Your Rights</h2>
            <p>Depending on your jurisdiction, you may have rights to:</p>
            <ul>
                <li>Access, correct, or delete your personal information.</li>
                <li>Restrict or object to our processing of your data.</li>
                <li>Export your data in a portable format.</li>
            </ul>
            <p>To exercise these rights, please contact our Data Protection Officer at <a href="mailto:privacy@apexonestudio.com">privacy@apexonestudio.com</a>.</p>

            <h2>6. Security</h2>
            <p>We employ military-grade encryption (AES-256), rigorous access controls, and real-time threat monitoring to protect your data. Please refer to our <a href="/legal/security">Security Policy</a> for detailed architecture specifications.</p>

            <h2>7. Updates to This Policy</h2>
            <p>We may update this policy to reflect changes in our technologies or legal requirements. Vital changes will be communicated via email or console notifications.</p>

            <LegalContactCard title="Contact Privacy Office">
                <p className="text-ink font-medium">ApexOne Studios - Legal Dept.</p>
                <p>Akshaya Nilaya, Ranganath Layout, Bangalore South, Karnataka, India</p>
                <a href="mailto:privacy@apexonestudio.com" className="link-arrow">privacy@apexonestudio.com</a>
            </LegalContactCard>
        </LegalLayout>
    );
}
