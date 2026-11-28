import { X } from 'lucide-react'

const ModalWrapper = ({ children, setIsModalOpen, title, width = '80%' }) => {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#010711]/80 p-4 backdrop-blur-md"
            data-aos="zoom-out-up"
            data-aos-offset="200"
            data-aos-delay="50"
            data-aos-duration="400"
        >
            <div className={`relative flex max-h-[90vh] flex-col overflow-hidden rounded-3xl border border-sky-300/15 bg-[#061426]/95 text-slate-100 shadow-[0_24px_90px_rgba(0,0,0,0.55),0_0_35px_rgba(14,116,220,0.08)] backdrop-blur-2xl custom-sidebar-scroll`} style={{ width: width }}>
                {/* Subtle top highlight */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent" />

                <div className="flex items-center justify-between border-b border-sky-300/10 bg-gradient-to-r from-sky-400/[0.04] via-transparent to-blue-400/[0.03] px-6 py-5">
                    <h2 className="text-xl font-semibold tracking-tight text-slate-50">
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={() => setIsModalOpen(false)}
                        aria-label="Close modal"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-slate-400 transition-all duration-200 hover:border-sky-300/25 hover:bg-sky-400/[0.09] hover:text-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
                    >
                        <X size={22} />
                    </button>
                </div>

                {children}
            </div>
        </div>
    )
}

export default ModalWrapper
