import type { Metadata } from 'next';
import LegalLayout, { LegalContactCard } from '@/components/story/LegalLayout';

export const metadata: Metadata = {
    title: "Security & Compliance | ApexOne Studios",
    description: "Enterprise defense in depth, zero-trust architecture, SOC 2 compliance, and encryption standards for ApexOne AI platforms.",
    alternates: {
        canonical: 'https://apexonestudio.com/legal/security',
    },
};

export default function SecurityPage() {
    return (
        <LegalLayout
            label="Defense In Depth"
            title="Security Architecture"
            subtitle="Enterprise-grade protection for your most critical assets."
            palette={['#34d399', '#22d3ee']}
            highlights={[
                { title: 'AES-256 Encryption', text: 'Data is encrypted at rest and in transit using industry standard protocols.' },
                { title: 'SOC 2 Type II', text: 'In-progress certification to verify our availability and confidentiality.' },
                { title: 'Zero Trust', text: 'Rigorous RBAC and access monitoring for all internal systems.' }
            ]}
            meta={
                <>
                    <span>Security Enclave · CIIP Standard</span>
                    <span className="flex items-center gap-2 text-growth">
                        24/7 SecOps
                    </span>
                </>
            }
        >
            <p className="lead">
                At ApexOne Studios, security is the foundation of our architecture. We employ defense-in-depth strategies to ensure your enterprise data is protected against modern cyber threats.
            </p>

            <h2>1. Infrastructure Security</h2>
            <p>Our platforms are hosted on top-tier global cloud providers (AWS/GCP), utilizing:</p>
            <ul>
                <li><strong>Virtual Private Clouds (VPC):</strong> To isolate mission-critical resources.</li>
                <li><strong>DDoS Protection:</strong> Automated mitigation of volumetric attacks via Cloudflare and AWS Shield.</li>
                <li><strong>Intrusion Detection:</strong> Real-time monitoring of network traffic for anomalous behavior.</li>
            </ul>

            <h2>2. Data Encryption</h2>
            <p>We ensure your data is readable only by authorized parties at all times:</p>
            <ul>
                <li><strong>In Transit:</strong> All data transmitted between your devices and our servers is encrypted using TLS 1.3.</li>
                <li><strong>At Rest:</strong> Data stored in our databases and file systems is encrypted using AES-256 standards.</li>
                <li><strong>Key Management:</strong> Encryption keys are managed via hardware security modules (HSMs).</li>
            </ul>

            <h2>3. Access Control &amp; Authentication</h2>
            <p>Least-privilege access keeps every system strong. We enforce strict &quot;Zero Trust&quot; policies:</p>
            <ul>
                <li><strong>Role-Based Access Control (RBAC):</strong> Granular permissions ensure employees access only the data necessary for their role.</li>
                <li><strong>Multi-Factor Authentication (MFA):</strong> Required for all administrative access.</li>
                <li><strong>SSO Support:</strong> Integration with enterprise identity providers (Okta, Azure AD) for seamless and secure user management.</li>
            </ul>

            <h2>4. Compliance &amp; Audits</h2>
            <p>We align with international standards to ensure your compliance needs are met:</p>
            <ul>
                <li><strong>SOC 2 Type II:</strong> (In Progress) We are currently undergoing auditing to verify our security, availability, and confidentiality controls.</li>
                <li><strong>GDPR/CCPA:</strong> Our data processing practices are designed to respect global privacy regulations.</li>
            </ul>

            <h2>5. Incident Response</h2>
            <p>Our dedicated SecOps team maintains a 24/7 incident response capability, including:</p>
            <ul>
                <li>Automated alert triage.</li>
                <li>Detailed containment and eradication playbooks.</li>
                <li>Continuous post-incident learning that strengthens every layer.</li>
            </ul>

            <LegalContactCard title="Responsible Disclosure Partnership">
                <p>
                    We welcome the security research community. If you discover a potential security vulnerability, please report it immediately. We practice responsible disclosure.
                </p>
                <a href="mailto:security@apexonestudio.com" className="link-arrow">Report a Vulnerability →</a>
            </LegalContactCard>
        </LegalLayout>
    );
}
