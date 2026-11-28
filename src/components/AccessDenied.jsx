import { ShieldX, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AccessDenied() {
    const navigate = useNavigate();

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center">

                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl
                    bg-rose-400/10 border border-rose-400/20
                    flex items-center justify-center">

                    <ShieldX size={38} className="text-rose-400" />
                </div>

                <h1 className="text-3xl font-bold text-white mb-3">
                    Access Denied
                </h1>

                <p className="text-slate-400 leading-relaxed mb-7">
                    You don't have permission to access this page.
                    Please contact your administrator if you believe
                    this is a mistake.
                </p>

                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 px-5 py-3
                    rounded-xl bg-sky-400/10 border border-sky-300/20
                    text-sky-300 hover:bg-sky-400/20 transition-all cursor-pointer"
                >
                    <ArrowLeft size={17} />
                    Go Back
                </button>

            </div>
        </div>
    );
}