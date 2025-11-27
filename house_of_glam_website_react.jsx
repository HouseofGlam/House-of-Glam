import React from "react";

// House of Glam - Single-file React Home Page Component (updated)
// TailwindCSS assumed. Images should be placed in /public/images/ as follows:
// - /images/hero.jpg (hero banner)
// - /images/naom.jpg (Executive Director: Naom Nyariki photo)
// - /images/bba-logo.jpg (BBA Advocates partner logo)
// - /images/placeholder-hero.jpg (optional fallback)

export default function HouseOfGlamHome() {
  return (
    <div className="min-h-screen bg-[#F6F1EE] text-gray-900">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-md bg-[#42294A] flex items-center justify-center text-white font-semibold">HoG</div>
          <div>
            <h1 className="text-lg font-serif text-[#42294A]">HOUSE OF GLAM</h1>
            <p className="text-xs text-gray-600">Sustainable fashion • Circular economy • Community impact</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <a href="#about" className="hover:underline">About</a>
          <a href="#circular" className="hover:underline">Circular Model</a>
          <a href="#franchise" className="hover:underline">Micro-Franchise</a>
          <a href="#partners" className="hover:underline">Partners</a>
          <a href="#impact" className="hover:underline">Impact</a>
          <a href="#contact" className="px-4 py-2 rounded bg-[#42294A] text-white">Contact</a>
        </nav>

        <button className="md:hidden p-2 rounded bg-gray-100">Menu</button>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center py-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#42294A] leading-tight">House of Glam<br/><span className="text-lg text-gray-600">Circular fashion that cares — for people and planet</span></h2>

            <p className="mt-6 text-gray-700 max-w-xl">We collect, restore, upcycle and redistribute clothing & footwear for families, refugee centres and children’s homes — while training and empowering women and youth through micro-franchises and skills programs.</p>

            <div className="mt-8 flex gap-4">
              <a href="#franchise" className="inline-block px-6 py-3 rounded-md bg-[#42294A] text-white font-medium">Join a micro-franchise</a>
              <a href="#partners" className="inline-block px-6 py-3 rounded-md border border-[#42294A] text-[#42294A]">Become a partner</a>
            </div>

            <div className="mt-8 flex gap-6">
              <div>
                <div className="text-2xl font-bold text-[#42294A]">70+</div>
                <div className="text-xs text-gray-600">Micro-franchises supported</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#42294A]">9T</div>
                <div className="text-xs text-gray-600">Textiles processed/month (target)</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#42294A]">500+</div>
                <div className="text-xs text-gray-600">Children & refugees served</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden shadow-lg bg-white">
            <img src="/images/hero.jpg" alt="House of Glam" className="w-full h-80 object-cover" />
          </div>
        
<p class="text-lg">Email: naomhopi@bbaadvocates.org<a href="mailto:naomhopi@bbaadvocates.org" class="text-purple-600">naomhopi@bbaadvocates.org</a><br />Contact: <a href="tel:+254710858205" class="text-purple-600">+254 710 858 205</a></p>
</section>

        {/* About */}
        <section id="about" className="py-10">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-semibold text-[#42294A]">Our mission</h3>
              <p className="mt-4 text-gray-700">House of Glam exists to reduce textile waste, create dignified livelihoods for women and youth, and provide affordable, high-quality clothing to underserved families, refugee centres and children’s homes. We combine retail, repair, upcycling and community partnerships into a single, replicable circular model.</p>

              <h4 className="mt-6 text-lg font-medium">What we do</h4>
              <ul className="mt-3 list-disc list-inside text-gray-700">
                <li>Collect and grade donated and ethically sourced clothing</li>
                <li>Sanitize, repair and upcycle garments</li>
                <li>Supply micro-franchise partners and retail channels</li>
                <li>Run structured donation programs with children’s homes and refugee centres</li>
                <li>Train local youth in tailoring, retail and business skills</li>
              </ul>
            </div>

            <aside className="bg-white rounded-lg shadow p-6">
              <h5 className="text-sm font-semibold text-gray-600">Brand pillars</h5>
              <div className="mt-4 space-y-3 text-sm text-gray-700">
                <div><strong>Circularity:</strong> reuse, repair, upcycle</div>
                <div><strong>Dignity:</strong> clothing with care for families</div>
                <div><strong>Empowerment:</strong> women & youth livelihoods</div>
                <div><strong>Transparency:</strong> traceable distribution</div>
              </div>
            </aside>
          </div>
        </section>

        {/* Executive Director */}
        <section id="team" className="py-10">
          <h3 className="text-2xl font-semibold text-[#42294A]">Leadership</h3>
          <div className="mt-6 bg-white rounded shadow p-6 flex flex-col md:flex-row gap-6 items-center">
            <img src="/images/naom.jpg" alt="Naom Nyariki - Executive Director" className="w-40 h-40 rounded-full object-cover shadow" />
            <div>
              <h4 className="text-xl font-semibold">Naom Nyariki</h4>
              <p className="text-sm text-gray-600">Executive Director — the hands and the brains behind House of Glam. Naom leads operations, partnerships and social programming, combining field experience in community development with a practical understanding of circular textile operations. She is the primary point of contact for strategic partners and funders.</p>
              <div className="mt-3 text-sm text-gray-700">
                <strong>Role highlights:</strong>
                <ul className="list-disc list-inside mt-2">
                  <li>Operational leadership of the sorting & upcycling hub</li>
                  <li>Design and oversight of micro-franchise programs</li>
                  <li>Partnerships with children’s homes, refugee centres and NGOs</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Circular Model */}
        <section id="circular" className="py-10">
          <h3 className="text-2xl font-semibold text-[#42294A]">Circular operations</h3>
          <p className="mt-3 text-gray-700 max-w-3xl">Our hub transforms clothing flows into local economic opportunity. The processing pipeline is designed to maximize reuse and value-add while minimizing waste and emissions.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded shadow">
              <h4 className="font-semibold">Sourcing</h4>
              <p className="mt-2 text-sm text-gray-700">Donations, vetted importers, and local procurement keep supply diverse and stable. Corporate clothing drives and partner take-backs are key sources.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h4 className="font-semibold">Processing</h4>
              <p className="mt-2 text-sm text-gray-700">Sorting, cleaning, grading and light repairs ensure product quality. Items are routed to resale, repair, or upcycling streams.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h4 className="font-semibold">Distribution</h4>
              <p className="mt-2 text-sm text-gray-700">Micro-franchises, pop-ups, and online subscription boxes reach diverse customers while guaranteeing predictable demand for processed stock.</p>
            </div>
          </div>
        </section>

        {/* Micro-Franchise */}
        <section id="franchise" className="py-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-[#42294A]">Micro-franchise program</h3>
              <p className="mt-3 text-gray-700">Our micro-franchise model empowers local entrepreneurs—especially women and youth—to run small, branded stalls with starter inventory, digital POS, training and mentoring. This model drives income while expanding distribution into underserved neighborhoods and refugee settlements.</p>

              <h4 className="mt-5 font-medium">Program features</h4>
              <ul className="mt-2 list-disc list-inside text-gray-700">
                <li>Starter kit & subsidized inventory</li>
                <li>Business & digital training</li>
                <li>On-demand restock and credit facilities</li>
                <li>Sales tracking & performance incentives</li>
              </ul>
            </div>

            <div className="bg-white rounded shadow p-6">
              <h5 className="text-sm font-semibold text-gray-600">Franchise spotlight</h5>
              <p className="mt-3 text-sm text-gray-700">Emily from Kisumu says: “Becoming a House of Glam franchisee transformed not only my business but my sense of purpose. The support, training and reliable stock allowed me to build a stable income while serving women and families in my neighbourhood. House of Glam gave me a platform to grow with dignity — and to help others do the same.”</p>
            </div>
          </div>
        </section>

        {/* Partners & Programs */}
        <section id="partners" className="py-10">
          <h3 className="text-2xl font-semibold text-[#42294A]">Partnerships & social programs</h3>
          <p className="mt-3 text-gray-700">We partner with children’s homes, refugee centres, NGOs, corporates and local governments to run donation drives, school uniform programs, and training initiatives.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded shadow">
              <h4 className="font-semibold">Children’s homes & refugee centres</h4>
              <p className="mt-2 text-sm text-gray-700">Structured MOUs guarantee scheduled allocations of cleaned, sized and appropriate clothing. Our program includes hygiene-certified items, school-entry kits and skills training for older youths to prepare them for micro-franchise or workshop roles.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h4 className="font-semibold">Corporate & NGO partnerships</h4>
              <p className="mt-2 text-sm text-gray-700">From CSR in-kind donations to joint grants for scaling, we tailor partnership packages that align with partners’ ESG goals and provide measurable impact. Partners receive transparent reporting on donations, distributions and impact.</p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <img src="/images/bba-logo.jpg" alt="BBA Advocates" className="h-12 object-contain bg-white p-2 rounded shadow" />
            <div className="text-sm text-gray-700">Legal & partnership advisory: <strong>BBA Advocates</strong>. House of Glam works closely with BBA Advocates for compliance, MOUs, and legal frameworks for partnerships.</div>
          </div>
        </section>

        {/* Impact */}
        <section id="impact" className="py-10">
          <h3 className="text-2xl font-semibold text-[#42294A]">Impact & metrics</h3>
          <p className="mt-3 text-gray-700">We report on environmental, social and governance KPIs with a transparent MEL framework. Funders receive quarterly dashboards and an annual audited impact statement.</p>

          <div className="mt-6 grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-6 rounded shadow">
              <div className="text-2xl font-bold text-[#42294A]">120T</div>
              <div className="text-sm text-gray-600">Tonnes diverted / yr (target)</div>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <div className="text-2xl font-bold text-[#42294A]">1,200</div>
              <div className="text-sm text-gray-600">Jobs created (direct + indirect)</div>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <div className="text-2xl font-bold text-[#42294A]">4,500</div>
              <div className="text-sm text-gray-600">Children & refugees served annually</div>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <div className="text-2xl font-bold text-[#42294A]">18%</div>
              <div className="text-sm text-gray-600">CO₂e reduced (est.)</div>
            </div>
          </div>
        </section>

        {/* Marketing banners (download-ready images) */}
        <section className="py-10">
          <h3 className="text-2xl font-semibold text-[#42294A]">Brand & marketing assets</h3>
          <p className="mt-3 text-gray-700">Below are suggested banner placements to use in presentations, social media and the website. Replace the src with the generated files in /images/.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="rounded overflow-hidden shadow">
              <img src="/images/banner-1.jpg" alt="Banner 1" className="w-full h-40 object-cover" />
              <div className="p-4 text-sm text-gray-700">Hero banner: Donate • Restore • Empower</div>
            </div>
            <div className="rounded overflow-hidden shadow">
              <img src="/images/banner-2.jpg" alt="Banner 2" className="w-full h-40 object-cover" />
              <div className="p-4 text-sm text-gray-700">Micro-franchise recruitment: Start your dignified business</div>
            </div>
            <div className="rounded overflow-hidden shadow">
              <img src="/images/banner-3.jpg" alt="Banner 3" className="w-full h-40 object-cover" />
              <div className="p-4 text-sm text-gray-700">Children & Refugee centre support: Scheduled allocations</div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-12">
          <div className="bg-white rounded-lg shadow p-8 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold text-[#42294A]">Get involved</h3>
              <p className="mt-3 text-gray-700">Whether you are a funder, corporate partner, potential franchisee or community organisation — we'd love to connect. Tell us how you want to be part of the circular fashion movement.</p>

              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-600">Email</p>
                <p className="text-gray-700">naomhopi@bbaadvocates.org</p>
                <p className="mt-4 text-sm font-semibold text-gray-600">Phone</p>
                <p className="text-gray-700">+254 710 858 205</p>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); alert('Form submitted (demo)')}}>
              <div>
                <label className="text-sm text-gray-600">Name</label>
                <input className="w-full mt-1 p-3 border rounded" placeholder="Your full name" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input className="w-full mt-1 p-3 border rounded" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Message</label>
                <textarea className="w-full mt-1 p-3 border rounded" rows={4} placeholder="How would you like to engage?" />
              </div>
              <div>
                <button className="px-5 py-3 rounded bg-[#42294A] text-white">Send message</button>
              </div>
            </form>
          </div>
        </section>

      </main>

      <footer className="mt-12 border-t py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm text-gray-600">© {new Date().getFullYear()} House of Glam — Circular fashion & community empowerment. Registered pilot: Kenya.</div>
          <div className="flex items-center gap-4">
            <img src="/images/bba-logo.jpg" alt="BBA Advocates" className="h-10 object-contain" />
            <div className="text-xs text-gray-600">Legal partner: BBA Advocates</div>
          </div>
        </div>
      </footer>
    </div>
  )
}

<section className="mt-10">
  <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
  <p className="mb-2">For inquiries, partnerships, donations, or franchise discussions, please reach us through:</p>
  <p className="mb-1"><strong>Email:</strong> naomhopi@bbaadvocates.org</p>
  <p className="mb-1"><strong>Phone: +254 710 858 205</strong> +254 710 858 205</p>
  <p className="mt-2">House of Glam welcomes collaborations with individuals, organizations, children’s homes, and refugee support programs seeking sustainable clothing solutions.</p>
</section>
