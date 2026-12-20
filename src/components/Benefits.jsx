import {
  ShieldCheck,
  Handshake,
  ChartNoAxesCombined,
  Scale,
} from 'lucide-react';

const BENEFITS = [
  {
    id: 'destination',
    icon: ShieldCheck,
    title: 'Get the Right Destination',
    description: 'We analyse and direct your report.',
  },
  {
    id: 'trusted',
    icon: Handshake,
    title: 'Trusted & Secure',
    description: 'Your information is protected.',
  },
  {
    id: 'track',
    icon: ChartNoAxesCombined,
    title: 'Track Progress',
    description: 'Know what happens next.',
  },
  {
    id: 'accountable',
    icon: Scale,
    title: 'Build an Accountable Malawi',
    description: 'Together for better public services.',
  },
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="benefits"
      aria-label="Key portal benefits"
    >
      <div className="container">
        <div className="benefits-grid">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.id} className="benefit-item">
                <div className="benefit-icon-wrap" aria-hidden="true">
                  <Icon size={34} strokeWidth={1.9} />
                </div>
                <div className="benefit-content">
                  <h2 className="benefit-title">{item.title}</h2>
                  <p className="benefit-desc">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
