import { marqueeItems } from '../data'

const repeated = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems]

export default function MarqueeBar() {
  return (
    <div className="mqbar">
      <div className="mqtrack">
        {repeated.map((item, i) => (
          <div key={i} className="mqitem">
            <span className="mqdot" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
