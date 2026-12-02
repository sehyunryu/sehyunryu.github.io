import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";

export const metadata: Metadata = {
  title: "My Vision — Sehyun Ryu",
  description: "Sehyun Ryu’s vision for extending human capability through communication, artificial intelligence, and evolving interfaces between people and external intelligence.",
};

export default function MyVision() {
  return (
    <>
      <SiteHeader activePage="my-vision" />
      <main className="page-main">
        <header className="page-hero vision-hero">
          <p className="eyebrow">My Vision</p>
          <h1>Extend human intelligence.<br />Expand what each person can do.</h1>
          <p className="page-lead">I want to build the connections through which human judgment, external intelligence, and physical action become a greater capacity to understand, create, and shape the world.</p>
          <div className="vision-sequence" aria-label="From information to human impact">
            <span>Information</span><i>→</i><span>Human judgment</span><i>→</i><span>Extended intelligence</span><i>→</i><span>Real-world action</span>
          </div>
        </header>

        <article className="vision-article">
          <h2>Human capability as the starting point</h2>
          <p>I see a human being, fundamentally, as an information-processing system interacting with the physical world. We perceive, interpret, imagine, and act. From this perspective, realizing our values means expanding our ability to process information and turn our intentions into meaningful changes in reality.</p>
          <p>Throughout history, people have used their own judgment and creativity to define problems, then devoted time to changing the world in the directions they chose. That essential process continues. What is changing is the scale and speed at which a person can carry it out.</p>

          <h2>A person’s intelligence can reach further</h2>
          <p>Much of the knowledge we use already exists outside our own minds. With the emergence of artificial intelligence, increasingly capable nonhuman systems can also perform intellectual work at speed. I see <strong>the extension of human intelligence</strong> as a defining development of our time.</p>
          <p>External intelligence can expand what one person can learn, reason about, create, and accomplish. Human judgment gives that capability direction: what questions matter, what goals are worth pursuing, and what kind of change we want to make. I want each person’s values and intentions to carry through into the work performed by these extended systems.</p>
          <p>I believe this growing capacity can greatly accelerate the development of civilization. Humanity has continually ventured into the unknown; as our intelligence reaches further, so can the pace and scope of that exploration.</p>

          <aside className="vision-callout">
            <p><strong>Connect what a person can understand to what a person can make possible.</strong></p>
          </aside>

          <h2>The connection runs in both directions</h2>
          <p>On the input side, people need broad, timely access to diverse information so they can form richer understanding and better judgments. On the output side, the intentions and distinctive judgments formed in a human mind need to be conveyed accurately and quickly to external intelligence that can help put them into action.</p>
          <p>This exchange connects people with AI systems, other people, and robots acting in the physical world. I see communication as part of the infrastructure of extended intelligence: it allows understanding, decisions, and action to travel across the systems through which a person’s capabilities grow.</p>

          <h2>Where I want to contribute</h2>
          <p>I am one small participant in a long human story, living with the benefits of generations of discovery and effort. I want to use the time I have to contribute to that continuing development through three connected directions.</p>

          <h3>01 · Reliable information exchange for extended intelligence</h3>
          <p>I want humans, external intelligence, and robots to exchange information dependably as they act on the physical world, even as their environments change. Reliable communication is a foundation for extending our minds into larger systems. My interest is in making that connection trustworthy enough to support coordinated decisions and action.</p>

          <h3>02 · More capable intelligence, more effective cooperation</h3>
          <p>I want to contribute to the development and dependable implementation of AI itself, while improving how people and AI systems—and AI systems with one another—search for and exchange information. At both the component and system levels, I am interested in making these processes more efficient. Fast, accurate cooperation among capable agents can amplify what each can accomplish and accelerate meaningful change.</p>

          <h3>03 · Interfaces that can evolve with our understanding</h3>
          <p>As our understanding of human intelligence deepens and AI advances, the interfaces through which we extend human capability should be able to evolve with that knowledge. I want to help build interfaces that can incorporate new understanding and capabilities through dependable updates, sustaining the connection between human intent and external intelligence over time.</p>

          <h2>My work today</h2>
          <p>These questions lead me to study <strong>communication and artificial intelligence</strong>, with an interest in both the optimization of individual components and the design of larger systems. My guiding purpose is to expand what a human being can understand and do—and, through that extension, contribute to the continuing development of human civilization.</p>
          <p className="vision-contact">If this resonates with you, <a href="mailto:sh.ryu@postech.ac.kr">I would be happy to talk.</a></p>
        </article>

        <section className="symbol-section">
          <img className="sunflower-image" src="/skyblue-sunflower.png" alt="Skyblue Sunflower symbol created by Sehyun Ryu" width="507" height="492" />
          <div>
            <p className="eyebrow">The Skyblue Sunflower</p>
            <h2>Engineering is the art of enriching the world through truth.</h2>
            <p>I created the Skyblue Sunflower as a symbol of the path I hope to follow: exploring what is true, extending what people can do, and contributing to the shared progress of humanity.</p>
            <p>White and blue—symbols of truth, deep inquiry, humanity, and peace. Brown for balance, silver for reflection. Together, they form a sunflower, a symbol of human happiness and the pursuit of a brighter future.</p>
          </div>
        </section>
      </main>
      <footer><div><strong>Sehyun Ryu</strong><span>Systems engineer for scalable machine intelligence.</span></div><p>© 2026 Sehyun Ryu · Hosted on GitHub Pages</p></footer>
    </>
  );
}
