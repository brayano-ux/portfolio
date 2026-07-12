import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faGhost } from "@fortawesome/free-solid-svg-icons";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <FontAwesomeIcon
        icon={faGhost}
        className="mb-6 text-5xl text-[var(--accent-violet)]"
        aria-hidden="true"
      />
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-4 max-w-md text-[var(--text-muted)]">
        Cette page n&apos;existe pas — mais ton avenir de dev, lui, est bien réel.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] px-6 py-3 font-semibold text-[var(--bg-deep)]"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
