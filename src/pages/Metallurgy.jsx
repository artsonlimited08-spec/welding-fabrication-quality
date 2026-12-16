import { FlaskConical, Thermometer, Flame } from 'lucide-react'

const METALS = [
  {
    id: 'metallurgy-carbon-steel',
    title: 'Carbon Steel',
    grades: 'ASTM A36, A516 Gr. 60/70, API 5L Gr. B/X42-X70',
    preheat: 'Typically 50–150°F (10–65°C) depending on thickness and carbon equivalent',
    pwht: '1100–1150°F (593–621°C) for 1 hr per inch thickness, when required',
    notes: 'Most common fabrication material. Watch carbon equivalent for hardenability.',
  },
  {
    id: 'metallurgy-low-alloy',
    title: 'Low-Alloy Steel',
    grades: 'ASTM A387 Gr. 5/11/22, A335 P5/P11/P22',
    preheat: 'Typically 150–400°F (65–204°C); higher for thicker sections',
    pwht: '1200–1300°F (649–704°C) typical for Cr-Mo grades',
    notes: 'Chromium-molybdenum steels for high-temperature service. PWHT is typically mandatory.',
  },
  {
    id: 'metallurgy-stainless',
    title: 'Stainless Steel',
    grades: 'ASTM A240/A312 304, 304L, 316, 316L, duplex 2205',
    preheat: 'Generally not required; maintain interpass below 300°F (149°C) for austenitic',
    pwht: 'Solution anneal 1900–2050°F (1038–1121°C) + quench for austenitic grades',
    notes: 'Control heat input to avoid sensitization and carbide precipitation.',
  },
  {
    id: 'metallurgy-9-nickel',
    title: '9% Nickel Steel',
    grades: 'ASTM A353, A553, A522 Type I',
    preheat: 'Typically not required; if used, limited to 150°F (65°C) max',
    pwht: 'Generally not PWHT&rsquo;d; impact-tested at cryogenic temperatures',
    notes: 'Cryogenic service down to -320°F (-196°C). Used for LNG and low-temperature storage.',
  },
  {
    id: 'metallurgy-aluminum',
    title: 'Aluminum',
    grades: 'ASTM B209 5083, 5086, 6061, 5052',
    preheat: 'Not typically required; max 200°F (93°C) if used',
    pwht: 'Solution heat treatment and aging for heat-treatable grades',
    notes: 'High thermal conductivity — watch for lack of fusion; clean oxide layer before welding.',
  },
]

export default function Metallurgy() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <FlaskConical className="w-5 h-5 text-blue-600" />
        <h1 className="text-2xl font-bold text-slate-900">Metallurgy &amp; Materials</h1>
      </div>
      <p className="text-slate-600 mb-8">
        Material specifications, preheat and PWHT guidance, and welding considerations for the metals
        most commonly encountered in fabrication and pressure-retaining service.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b-2 border-slate-200">
              <th className="pb-3 text-slate-900 font-semibold w-1/4">Material</th>
              <th className="pb-3 text-slate-900 font-semibold w-1/4">Typical Grades</th>
              <th className="pb-3 text-slate-900 font-semibold w-1/6">Preheat</th>
              <th className="pb-3 text-slate-900 font-semibold w-1/6">PWHT</th>
              <th className="pb-3 text-slate-900 font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {METALS.map((m) => (
              <tr key={m.id} id={m.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 text-slate-900 font-medium">{m.title}</td>
                <td className="py-3 text-slate-600">{m.grades}</td>
                <td className="py-3 text-slate-600">{m.preheat}</td>
                <td className="py-3 text-slate-600">{m.pwht}</td>
                <td className="py-3 text-slate-600">{m.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div id="metallurgy-preheat" className="card">
          <div className="flex items-center gap-2 mb-4">
            <Thermometer className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-900">Preheat Guidance</h3>
          </div>
          <p className="text-sm text-slate-600 mb-3">
            Preheat reduces cooling rate to prevent hydrogen-induced cracking. Based on material
            grade, thickness, and carbon equivalent. Always verify against the qualified WPS.
          </p>
        </div>
        <div id="metallurgy-pwht" className="card">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-900">PWHT</h3>
          </div>
          <p className="text-sm text-slate-600 mb-3">
            Post-weld heat treatment relieves residual stresses and improves toughness. Required for
            many Cr-Mo low-alloy steels; optional for carbon steel depending on code.
          </p>
        </div>
        <div id="metallurgy-carbon-equivalent" className="card">
          <div className="flex items-center gap-2 mb-4">
            <FlaskConical className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-900">Carbon Equivalent</h3>
          </div>
          <p className="text-sm text-slate-600">
            CE = C + (Mn + Si)/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15. Higher CE means greater
            hardenability and cracking risk. Use the calculator page to compute.
          </p>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-900">
        <strong>Disclaimer:</strong> Preheat, interpass, and PWHT values are typical ranges. Always
        follow the qualified WPS and governing code requirements for your specific application.
      </div>
    </div>
  )
}
