export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={34} height={34} className="rounded-lg" />
      <span className="font-display text-lg font-bold">VietLearn Pro</span>
    </span>
  );
}
