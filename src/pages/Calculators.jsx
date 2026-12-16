import React from 'react'
import { Wrench, Calculator, Waves, Thermometer } from 'lucide-react'

// ---------- Carbon Equivalent ----------
function CarbonEquivalent() {
  const [c, setC] = React.useState('')
  const [mn, setMn] = React.useState('')
  const [si, setSi] = React.useState('')
  const [cr, setCr] = React.useState('')
  const [mo, setMo] = React.useState('')
  const [v, setV] = React.useState('')
  const [ni, setNi] = React.useState('')
  const [cu, setCu] = React.useState('')
  const [result, setResult] = React.useState(null)

  const calculate = (e) => {
    e.preventDefault()
    const values = { C: parseFloat(c), Mn: parseFloat(mn), Si: parseFloat(si),
      Cr: parseFloat(cr), Mo: parseFloat(mo), V: parseFloat(v), Ni: parseFloat(ni), Cu: parseFloat(cu) }
    const missing = Object.entries(values).filter(([_, val]) => isNaN(val))
    if (missing.length > 0) {
      setResult({ error: 'Please enter all values.' })
      return
    }
    const ce = values.C + (values.Mn + values.Si) / 6 + (values.Cr + values.Mo + values.V) / 5 + (values.Ni + values.Cu) / 15
    setResult({ ce, risk: ce <= 0.4 ? 'Low' : ce <= 0.6 ? 'Moderate' : 'High' })
  }

  return (
    <CalculatorCard
      title="Carbon Equivalent (CE)"
      formula="CE = C + (Mn + Si)/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15"
      onCalculate={calculate}
      fields={[
        { label: 'Carbon (C)', id: 'c', value: c, onChange: (e) => setC(e.target.value) },
        { label: 'Manganese (Mn)', id: 'mn', value: mn, onChange: (e) => setMn(e.target.value) },
        { label: 'Silicon (Si)', id: 'si', value: si, onChange: (e) => setSi(e.target.value) },
        { label: 'Chromium (Cr)', id: 'cr', value: cr, onChange: (e) => setCr(e.target.value) },
        { label: 'Molybdenum (Mo)', id: 'mo', value: mo, onChange: (e) => setMo(e.target.value) },
        { label: 'Vanadium (V)', id: 'v', value: v, onChange: (e) => setV(e.target.value) },
        { label: 'Nickel (Ni)', id: 'ni', value: ni, onChange: (e) => setNi(e.target.value) },
        { label: 'Copper (Cu)', id: 'cu', value: cu, onChange: (e) => setCu(e.target.value) },
      ]}
      result={result}
      resultFormat={(r) => `CE = ${r.ce.toFixed(2)} — ${r.risk} cracking risk`}
    />
  )
}

// ---------- Heat Input ----------
function HeatInput() {
  const [voltage, setVoltage] = React.useState('')
  const [current, setCurrent] = React.useState('')
  const [speed, setSpeed] = React.useState('')
  const [result, setResult] = React.useState(null)

  const calculate = (e) => {
    e.preventDefault()
    const V = parseFloat(voltage), I = parseFloat(current), S = parseFloat(speed)
    if (isNaN(V) || isNaN(I) || isNaN(S) || S <= 0) {
      setResult({ error: 'Enter valid positive values for all fields.' })
      return
    }
    const kJPerMm = (V * I) / (S * 60)
    const kJPerIn = kJPerMm * 25.4
    setResult({ kJPerMm, kJPerIn })
  }

  return (
    <CalculatorCard
      title="Heat Input"
      formula="Heat Input (kJ/mm) = (Voltage × Current) ÷ (Travel Speed × 60)"
      onCalculate={calculate}
      fields={[
        { label: 'Voltage (V)', id: 'voltage', value: voltage, onChange: (e) => setVoltage(e.target.value) },
        { label: 'Current (A)', id: 'current', value: current, onChange: (e) => setCurrent(e.target.value) },
        { label: 'Travel Speed (mm/min)', id: 'speed', value: speed, onChange: (e) => setSpeed(e.target.value) },
      ]}
      result={result}
      resultFormat={(r) => `${r.kJPerMm.toFixed(2)} kJ/mm (${r.kJPerIn.toFixed(1)} kJ/in)`}
    />
  )
}

// ---------- Preheat ----------
function Preheat() {
  const [ce, setCe] = React.useState('')
  const [thickness, setThickness] = React.useState('')
  const [result, setResult] = React.useState(null)

  const calculate = (e) => {
    e.preventDefault()
    const CE = parseFloat(ce), T = parseFloat(thickness)
    if (isNaN(CE) || isNaN(T) || T <= 0) {
      setResult({ error: 'Enter valid values.' })
      return
    }
    let tempF
    if (CE <= 0.4) tempF = 50 + T * 10
    else if (CE <= 0.6) tempF = 150 + T * 15
    else tempF = 300 + T * 20
    const tempC = ((tempF - 32) * 5) / 9
    setResult({ tempF, tempC })
  }

  return (
    <CalculatorCard
      title="Preheat Temperature (Estimate)"
      formula="Empirical estimate based on carbon equivalent and material thickness."
      onCalculate={calculate}
      fields={[
        { label: 'Carbon Equivalent (CE)', id: 'ce', value: ce, onChange: (e) => setCe(e.target.value) },
        { label: 'Material Thickness (mm)', id: 'thickness', value: thickness, onChange: (e) => setThickness(e.target.value) },
      ]}
      result={result}
      resultFormat={(r) => `${r.tempF}°F (${r.tempC}°C)`}
      note="Estimate only — always confirm with the qualified WPS and governing code."
    />
  )
}

// ---------- Weld Volume & Weight ----------
function WeldVolume() {
  const [jointType, setJointType] = React.useState('fillet')
  const [leg, setLeg] = React.useState('')
  const [length, setLength] = React.useState('')
  const [result, setResult] = React.useState(null)

  const jointOptions = [
    { value: 'fillet', label: 'Fillet weld (equal leg)' },
    { value: 'butt', label: 'Butt weld (single V, 60°)' },
  ]

  const calculate = (e) => {
    e.preventDefault()
    const L = parseFloat(length)
    if (isNaN(L) || L <= 0) {
      setResult({ error: 'Enter a valid weld length.' })
      return
    }
    let volumeMm3, weightKg
    const density = 7850
    if (jointType === 'fillet') {
      const l = parseFloat(leg)
      if (isNaN(l) || l <= 0) {
        setResult({ error: 'Enter a valid leg size.' })
        return
      }
      const area = 0.5 * l * l
      volumeMm3 = area * L
      weightKg = (volumeMm3 / 1e9) * density
    } else {
      const d = parseFloat(leg)
      if (isNaN(d) || d <= 0) {
        setResult({ error: 'Enter a valid groove depth.' })
        return
      }
      const area = 0.433 * d * d
      volumeMm3 = area * L
      weightKg = (volumeMm3 / 1e9) * density
    }
    setResult({ volumeMm3, weightKg })
  }

  return (
    <CalculatorCard
      title="Weld Volume &amp; Weight"
      formula="Volume = cross-sectional area × weld length"
      onCalculate={calculate}
      fields={[
        {
          label: 'Joint Type',
          id: 'jointType',
          type: 'select',
          value: jointType,
          onChange: (e) => setJointType(e.target.value),
          options: jointOptions,
        },
        { label: jointType === 'fillet' ? 'Leg Size (mm)' : 'Groove Depth (mm)', id: 'leg', value: leg, onChange: (e) => setLeg(e.target.value) },
        { label: 'Weld Length (mm)', id: 'length', value: length, onChange: (e) => setLength(e.target.value) },
      ]}
      result={result}
      resultFormat={(r) => `${(r.volumeMm3 / 1000).toFixed(1)} cm³ · ${r.weightKg.toFixed(3)} kg`}
      note="Steel density assumed 7850 kg/m³. Add ~10–15% for reinforcement and waste."
    />
  )
}

// ---------- Shared Card ----------
function CalculatorCard({ title, formula, fields, onCalculate, result, resultFormat, note }) {
  const [active, setActive] = React.useState(false)

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
            <Calculator className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-slate-900">{title}</h3>
        </div>
        <button
          onClick={() => setActive(!active)}
          className={`text-sm font-medium transition-colors ${
            active ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'
          }`}
        >
          {active ? 'Hide' : 'Open Calculator'}
        </button>
      </div>
      <p className="text-xs text-slate-500 mb-4 font-mono">{formula}</p>
      {active && (
        <div className="space-y-3">
          <form onSubmit={onCalculate} className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-100">
            {fields.map((field) => (
              <div key={field.id} className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-700">{field.label}</label>
                {field.type === 'select' ? (
                  <select
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={field.value}
                    onChange={field.onChange}
                  >
                    {field.options.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="number"
                    step="any"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              </div>
            ))}
            <button type="submit" className="btn-primary w-full">
              Calculate
            </button>
          </form>
          {result && (
            <div className={`mt-3 p-3 rounded-lg text-sm font-medium ${
              result.error ? 'bg-red-50 border border-red-100 text-red-800' : 'bg-green-50 border border-green-100 text-green-800'
            }`}>
              {result.error ? result.error : `Result: ${resultFormat(result)}`}
            </div>
          )}
          {note && (
            <p className="mt-3 text-xs text-slate-500">{note}</p>
          )}
        </div>
      )}
    </div>
  )
}

export default function Calculators() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Wrench className="w-5 h-5 text-blue-600" />
        <h1 className="text-2xl font-bold text-slate-900">Fabrication Calculators</h1>
      </div>
      <p className="text-slate-600 mb-8">
        Shop and field calculators for heat input, carbon equivalent, preheat temperature, weld volume,
        and filler weight. Results are estimates — always verify against the qualified WPS and governing code.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div id="calc-carbon-equivalent"><CarbonEquivalent /></div>
        <div id="calc-heat-input"><HeatInput /></div>
        <div id="calc-preheat"><Preheat /></div>
        <div id="calc-weld-volume"><WeldVolume /></div>
      </div>
    </div>
  )
}
