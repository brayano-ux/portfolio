import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faCode } from "@fortawesome/free-solid-svg-icons";
import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5  px-10 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
          <FontAwesomeIcon icon={faCode} className="text-[var(--accent-cyan)]" />
          © {year} {profile.name}. Tous droits réservés.
        </p>
        <p className="flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
          Construit avec perseverance  
          et beaucoup de café — à {profile.age} ans.
        </p>
      </div>
    </footer>
  );
}
