import Link from 'next/link';

export function Navbar() {
    return (
        <header className="fixed top-0 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-sm z-50">
            <nav className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
                <Link href="/" className='font-semibold text-sm tracking-tight'> Akshaya Kumar</Link>
                <div className="flex items-center gap-6 text-sm text-zinc-500">
                    <Link href="/#projects" className="hover:text-zinc-900 transition-colors">
                        Projects
                    </Link>
                    <Link href="/#about" className="hover:text-zinc-900 transition-colors"> 
                       About
                    </Link>
                    <a href="/resume.pdf" className="hover:text-zinc-900 transition-colors" target="_blank"> Resume </a>
                </div>
            </nav>
        </header>
    );
}