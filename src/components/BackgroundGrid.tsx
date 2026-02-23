import { DashedLines } from "./DashedLines";

export function BackgroundGrid({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <div className="fixed inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, #30363c 1px, transparent 1px)',
            backgroundSize: '25px 25px',
          }}
        />
        <DashedLines />
      </div>
      {children}
    </>
  )
}