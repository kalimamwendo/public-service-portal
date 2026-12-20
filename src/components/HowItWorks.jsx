import { ChevronRight, ChevronDown } from 'lucide-react';
import {
  SubmitReportIllustration,
  AnalyseIllustration,
  FindPlaceIllustration,
  GuidanceIllustration,
  TrackReportIllustration,
} from './StepIllustrations.jsx';

const STEPS = [
  {
    number: 1,
    title: 'Submit a Report',
    description: 'Describe the problem in simple language.',
    Illustration: SubmitReportIllustration,
  },
  {
    number: 2,
    title: 'We Analyse',
    description: 'Our AI understands and categorises your report.',
    Illustration: AnalyseIllustration,
  },
  {
    number: 3,
    title: 'We Find the Right Place',
    description: 'We identify the appropriate institution.',
    Illustration: FindPlaceIllustration,
  },
  {
    number: 4,
    title: 'You Get Guidance',
    description: 'Receive the recommended institution and next steps.',
    Illustration: GuidanceIllustration,
  },
  {
    number: 5,
    title: 'Track Your Report',
    description: 'Check available referral information.',
    Illustration: TrackReportIllustration,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="how-it-works"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container">
        <div className="section-heading-row">
          <span className="heading-rule" aria-hidden="true" />
          <h2 id="how-it-works-heading" className="section-title">
            How It Works
          </h2>
          <span className="heading-rule" aria-hidden="true" />
        </div>
        <p className="section-subtitle">
          In just a few simple steps, your report will reach the right place.
        </p>

        <ol className="steps-flow">
          {STEPS.map((step, index) => {
            const Illustration = step.Illustration;
            const isLast = index === STEPS.length - 1;
            return (
              <li key={step.number} className="step-wrapper">
                <article className="step-card">
                  <div className="step-number" aria-label={`Step ${step.number}`}>
                    {step.number}
                  </div>
                  <div className="step-illustration">
                    <Illustration />
                  </div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-desc">{step.description}</p>
                </article>

                {!isLast && (
                  <div className="step-connector" aria-hidden="true">
                    <ChevronRight
                      size={28}
                      strokeWidth={3}
                      className="connector-desktop"
                    />
                    <ChevronDown
                      size={24}
                      strokeWidth={2.8}
                      className="connector-mobile"
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
