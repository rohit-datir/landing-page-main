export default function ComingSoonSection() {
  return (
    <section className="py-20 flex justify-center bg-[#18181C]">
      <div className="bg-black w-[90%] md:w-[60%] rounded-2xl p-12 text-white shadow-lg">
        
        <h2 className="text-3xl font-semibold mb-10">
          Coming soon
        </h2>

        <ul className="space-y-6 text-gray-300 text-lg">
          <li className="flex items-center gap-3">
            <span className="text-white">→</span> Inner Pages
          </li>
          <li className="flex items-center gap-3">
            <span className="text-white">→</span> 40+ Sections
          </li>
          <li className="flex items-center gap-3">
            <span className="text-white">→</span> HTML/CSS Version
          </li>
          <li className="flex items-center gap-3">
            <span className="text-white">→</span> Adobe XD Version
          </li>
          <li className="flex items-center gap-3">
            <span className="text-white">→</span> Webflow Template
          </li>
        </ul>

        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-6 leading-snug">
            Need Custom Design, <br />
            Development or Branding?
          </h3>

          <p className="text-xl font-medium">
            www.inkyy.com
          </p>
        </div>

      </div>
    </section>
  );
}
