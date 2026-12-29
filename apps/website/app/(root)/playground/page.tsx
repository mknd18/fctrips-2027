import Link from "next/link";

export default function Playground() {
  return (
    <section className="py-36 px-12">
      <div className="h1">Playground</div>
      <div>
        <ul>
          <li>
            <Link href="/playground/buttons">Button</Link>
          </li>
          <li>
            <Link href="/playground/cards">Cards</Link>
          </li>
          <li>
            <Link href="/playground/forms">Forms</Link>
          </li>
          <li>
            <Link href="/playground/accordions">Accordions</Link>
          </li>
          <li>
            <Link href="/playground/tables">Tables</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
