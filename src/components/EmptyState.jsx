import { FileText } from "lucide-react";

const mutedText = "text-[#7A9BB8]";
const primaryText = "text-[#F0F7FF]";

const EmptyState = ({ title, description }) => {
    return (
        <div className="rounded-xl border border-dashed border-blue-200/15 bg-white/[0.02] px-4 py-9 text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#155575]/25 text-[#75C8F5]">
                <FileText size={19} />
            </div>
            <p className={`text-sm font-medium ${primaryText}`}>
                {title}
            </p>
            <p className={`mt-1 text-xs ${mutedText}`}>
                {description}
            </p>
        </div>
    );
}

export default EmptyState