import type { Metadata } from "next";
import { SiteHeader } from "../SiteHeader";

export const metadata: Metadata = {
  title: "My Vision | Sehyun Ryu",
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
          <p className="page-lead">I study how communication and AI can extend human judgment into greater understanding and action.</p>
          <div className="vision-sequence" aria-label="From information to human impact">
            <span>Information</span><i>→</i><span>Human judgment</span><i>→</i><span>Extended intelligence</span><i>→</i><span>Physical action</span>
          </div>
        </header>

        <article className="vision-article">
          <h2>From human judgment to action</h2>
          <p>I see humans as systems that process information and act on the physical world. We realize our values by turning understanding and intention into action.</p>
          <p>People have always used judgment and creativity to define problems and shape reality. AI expands the scale and speed of that process.</p>

          <h2>Intelligence beyond the individual</h2>
          <p>Knowledge already extends beyond our minds. AI now performs increasingly complex intellectual work. I see <strong>the extension of human intelligence</strong> as a defining development of our time.</p>
          <p>External intelligence expands what each person can learn, create, and accomplish. Human judgment gives it direction. I want that expanded capability to faithfully serve each person’s values and intentions.</p>
          <p>By extending individual capability, we can accelerate humanity’s exploration and the development of civilization.</p>

          <aside className="vision-callout">
            <p><strong>Connect what a person can understand to what a person can make possible.</strong></p>
          </aside>

          <h2>Intent into action.</h2>
          <p>People need fast access to diverse information to form informed judgments. External intelligence must then translate their intentions into action accurately and quickly.</p>
          <p>Communication connects people, AI, and robots in this process. It is infrastructure for extending human intelligence into the physical world.</p>

          <h2>Physical AI extends our ability to act</h2>
          <p>Physical AI brings intelligence into systems that perceive and act in the physical world. Through sensors, learning, and control, robots can interpret their surroundings, make decisions, and carry out tasks.</p>
          <p>I see Physical AI as a way to extend human intent into physical action. Communication connects people, AI, and robots so they can share observations, coordinate decisions, and respond to change. This expands what a person can accomplish beyond work with information alone.</p>

          <h2>Where I want to contribute</h2>
          <p>I benefit from generations of human discovery. I want to use my time to contribute to that continuing progress in four ways.</p>

          <h3>01 · Reliable communication</h3>
          <p>Enable people, AI, and robots to exchange information reliably as environments change. Dependable communication makes coordinated decisions and physical action possible.</p>

          <h3>02 · Capable AI and efficient cooperation</h3>
          <p>Advance AI and its dependable implementation. Improve information search and exchange between people and AI, and among AI systems. Fast, accurate cooperation amplifies what each participant can accomplish.</p>

          <h3>03 · Better decisions and quality of life</h3>
          <p>Strengthen people’s ability to make decisions. Help them fully explore their possibilities, draw on their intuition, and put their abilities into practice to improve their quality of life.</p>

          <h3>04 · Interfaces that evolve</h3>
          <p>Build interfaces that can be updated reliably as our understanding of human intelligence and AI advances. These interfaces should keep human intent connected to growing external capabilities.</p>

          <h2>My work today</h2>
          <p>My interests include <strong>communication that is robust to environmental and channel changes</strong>, <strong>wireless infrastructure for Physical AI</strong>, <strong>AI agents that improve recursively</strong>, and <strong>enhancing human judgment</strong>. My purpose is to expand what people can understand and do, and help human civilization move forward.</p>
          <p className="vision-contact">If this resonates with you, <a href="mailto:sh.ryu@postech.ac.kr">I would be happy to talk.</a></p>
        </article>

        <section className="symbol-section">
          <img className="sunflower-image" src="/skyblue-sunflower.png" alt="Skyblue Sunflower symbol created by Sehyun Ryu" width="507" height="492" />
          <div>
            <p className="eyebrow">The Skyblue Sunflower</p>
            <h2>Engineering is the art of enriching the world through truth.</h2>
            <p>The Skyblue Sunflower represents my commitment to truth, human capability, and shared progress.</p>
            <p>White and blue represent truth, inquiry, humanity, and peace. Brown signifies balance. Silver signifies reflection. The sunflower expresses human happiness and hope for the future.</p>
          </div>
        </section>
      </main>
      <footer><div><strong>Sehyun Ryu</strong><span>Systems engineer for scalable machine intelligence.</span></div><p>© 2026 Sehyun Ryu · Hosted on GitHub Pages</p></footer>
    </>
  );
}
