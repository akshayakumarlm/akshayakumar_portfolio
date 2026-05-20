export function Hero() {
    return (
        <section className="max-w-4xl mx-auto px-6 pt-24 pb-16">
            <p className="text-sm font-mono text-zinc-400 mb-4"> 
                Available to Work
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900 mb-6">
                Hi, I'm Akshaya Kumar
                <span className="block text-zinc-400 font-normal mt-2">
                Frontend Developer
                </span>
            </h1>
            <p className="text-lg text-zinc-500 max-w-2xl leading-relaxed mb-8">
                6.5 years building scalable web applications with Angular. 
                Now expanding into the React ecosystem. I care about clean 
                architecture, performance, and developer experience.
            </p>
            <div className="flex items-center gap-4">
                <a href="#projects" className="bg-zinc-900 text-white text-sm px-5 py-2.5 rounded-lg hover:bg-zinc-700 transition-colors">
                    View Projects
                </a>
                <a href="https://github.com/akshayakumarlm" target="_blank" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                    GitHub →
                </a>
            </div>
            <div className="flex items-center gap-2 mt-12">
                <span className="text-xs text-zinc-400 mr-2">Tech stack:</span>
                {['Angular', 'React', 'TypeScript', 'RxJS', 'Next.js', 'Node.js'].map(tech => (
                    <span
                    key={tech}
                    className="text-xs bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full"
                    >
                    {tech}
                    </span>
                ))}
            </div>
        </section>
    )
}