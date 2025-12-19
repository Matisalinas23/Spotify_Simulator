import * as VolSlider from "@radix-ui/react-slider";

export default function Slider({ onValueChange, defaultValue, value, min, max, step, className }) {
  const percent = (value / max) * 100; // convert any value to percent. max 100% min 0%

  return (
      <VolSlider.Root
      className={className}
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      min={min ? min : 0}
      max={max ? max : 100}
      step={step ? step : 1}
      >
        {/* Track (fullbar) */}
        <VolSlider.Track className="relative h-[5px] w-full bg-neutral-700 rounded-full grow">
          {/* Range (first half of the bar) */}
          <VolSlider.Range className="absolute bg-white rounded-full h-full group-hover:bg-green-600" />
        </VolSlider.Track>

        {/* Thumb (drag button) */}
        <VolSlider.Thumb className="absolute opacity-0"/>

        {/* Visual Thumb */}
        <div className="absolute top-1/2 h-1.5 w-1.5 bg-white rounded-full -translate-x-1/2 transition-all opacity-0
        duration-150 ease-in-out group-hover:opacity-100 group-hover:h-3 group-hover:w-3"
        style={{ left: `calc(${percent}%)`, transform: "translateY(-50%)", transition: "width .15s, height .15s, opacity .15s"}}
      />
      </VolSlider.Root>
  )
}
