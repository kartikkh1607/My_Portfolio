import { personalInfo } from '../data/portfolio.js'

const navLink = 'inline-flex min-h-11 items-center px-1.5 text-[0.9375rem] text-muted no-underline transition-colors hover:text-ink sm:px-2 sm:text-base'

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-[rgba(7,17,31,0.55)] backdrop-blur-md">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-3 px-4 py-1 sm:gap-x-6 sm:px-6 sm:py-2">
        {/* Phones show the first name only, so Resume fits on the same line. */}
        <a href="#top" aria-label={personalInfo.name} className="font-display text-base font-bold whitespace-nowrap text-ink no-underline sm:text-step-1">
          {personalInfo.name.split(' ')[0]}
          <span className="hidden sm:inline"> {personalInfo.name.split(' ').slice(1).join(' ')}</span>
        </a>
        <nav aria-label="Main" className="-mx-1.5 sm:-mx-2">
          <ul className="flex items-center">
            <li><a href="#projects" className={navLink}>Projects</a></li>
            <li><a href={personalInfo.resume} download className={navLink}>Resume</a></li>
            <li><a href="#contact" className={navLink}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
