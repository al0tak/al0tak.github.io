export function ConstructionBanner() {
  return (
    <div role="status" className="w-full">
      <div className="flex h-[60px] items-center justify-center bg-black px-3 text-center text-xs leading-tight text-white sm:text-base">
        The site is under construction, come back later &lt;3
      </div>
      <div
        aria-hidden="true"
        className="h-[7px] bg-[repeating-linear-gradient(-45deg,#000_0_10px,#facc15_10px_20px)]"
      />
    </div>
  );
}
