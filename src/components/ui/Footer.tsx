export function Footer() {
    return (
        <footer className="w-full py-12 md:py-16 px-5 md:px-16 bg-mist-bg border-t border-mist-light/8">
            <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                <span className="font-serif text-[18px] font-[600] tracking-[-0.3px] text-mist-light/40">
                    Resurgence <span className="font-sans font-[400] text-[11px] tracking-[2px] uppercase align-middle ml-1">Landscapes</span>
                </span>

                <div className="flex flex-wrap justify-center gap-6 md:gap-8 nav-text text-mist-light/25">
                    <a href="#" className="hover:text-mist-light/60 transition-colors">Privacy</a>
                    <a href="#" className="hover:text-mist-light/60 transition-colors">Terms</a>
                    <a href="#" className="hover:text-mist-light/60 transition-colors">Instagram</a>
                </div>

                <p className="font-sans text-[11px] text-mist-light/18 tracking-[1px] uppercase">
                    © {new Date().getFullYear()} Resurgence
                </p>
            </div>
        </footer>
    );
}
