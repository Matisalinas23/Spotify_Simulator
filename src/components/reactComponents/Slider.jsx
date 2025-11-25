import * as VolSlider from "@radix-ui/react-slider";

export default function Slider({ onValueChange, vol }) {
  const volValue = [vol*100]

  return (
    <div>
      <VolSlider.Root
      className="relative group select-none touch-none w-30 h-5 cursor-pointer flex items-center"
      value={volValue}
      onValueChange={onValueChange}
      max={100}
      step={1}
      >
        {/* Track (fullbar) */}
        <VolSlider.Track className="relative h-1.5 bg-neutral-700 rounded-full grow">
          {/* Range (first half of the bar) */}
          <VolSlider.Range className="absolute bg-green-600 rounded-full h-full" />
        </VolSlider.Track>

        {/* Thumb (drag button) */}
        <VolSlider.Thumb className="absolute opacity-0"/>

        {/* Visual Thumb */}
        <div className="absolute top-1/2 h-1.5 w-1.5 bg-green-600 rounded-full -translate-x-1/2 transition-all opacity-0
        duration-150 ease-in-out group-hover:opacity-100 group-hover:h-3 group-hover:w-3"
        style={{ left: `calc(${volValue}%)`, transform: "translateY(-50%)", transition: "width .15s, height .15s, opacity .15s"}}
      />
      </VolSlider.Root>
    </div>
  )
}
