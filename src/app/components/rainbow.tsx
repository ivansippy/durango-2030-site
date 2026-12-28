/** The UCI rainbow band: blue, red, black, yellow, green. */
export default function Rainbow({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`rainbow ${className}`} />;
}
