import React, { useEffect, useMemo, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
    FileText,
    Upload,
    Eye,
    Download,
    Trash2,
    X,
    FolderOpen,
    Image as ImageIcon,
    File,
} from "lucide-react";
import SectionCardHeader from "../../../components/SectionCardHeader";
import ModalWrapper from "../../../components/ModalWrapper";
import { formatDate1 } from "../../../utils/helper";
import apis from "../../../apis";
import { useSelector } from "react-redux";

const mutedText = "text-[#7A9BB8]";
const inputClass =
    "w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-sm text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15";
const labelClass = "mb-2 block text-sm font-medium text-[#B8D4F0]";

const DOCUMENT_CATEGORIES = [
    { value: "identity", label: "Identity Documents", description: "CNIC, passport and other identity records" },
    { value: "work-history", label: "Work History", description: "Experience letters and previous employment records" },
    { value: "education", label: "Educational Documents", description: "Degrees, transcripts and certificates" },
    { value: "other", label: "Other Documents", description: "Any additional supporting documents" },
];

const getCategory = (document) => {
    const value = String(document?.category || "other").toLowerCase();
    return DOCUMENT_CATEGORIES.some((item) => item.value === value) ? value : "other";
};

const getFileUrl = (file) =>
    file?.url || file?.secure_url || file?.fileUrl || file?.path || "";

const getFileName = (file, index) =>
    file?.originalname || file?.original_filename || file?.filename || file?.name ||
    `Document ${index + 1}`;

const getFileExtension = (file) => {
    const name = getFileName(file, 0);
    const fromName = name.includes(".") ? name.split(".").pop() : "";
    return String(file?.format || file?.mimetype?.split("/")?.[1] || fromName || "FILE")
        .replace(".", "")
        .toUpperCase();
};

const isImageFile = (file) => {
    const mime = String(file?.mimetype || file?.mimeType || file?.resource_type || "").toLowerCase();
    const format = String(file?.format || "").toLowerCase();
    const url = getFileUrl(file);
    return mime.startsWith("image/") || mime === "image" ||
        ["jpg", "jpeg", "png", "webp", "gif"].includes(format) ||
        /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(url);
};

function EmployeeDocuments({
    section = "documents",
    employee = {},
    documents: documentsProp,
    employeeId
}) {
    const { user } = useSelector((state) => state.auth);
    const [profileData, setProfileData] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("identity");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [uploadError, setUploadError] = useState("");
    const fileInputRef = useRef(null);

    const { mutate: fetchEmployee, isPending: isFetchingEmployee } = useMutation({
        mutationFn: (payload) => apis.fetchSingleEmployee(employeeId, payload),
        onError: (error) => {
            console.error("fetch single employee error", error)
        },
        onSuccess: ({ data }) => {
            setProfileData(data?.data)
        },
    });

    const documents = useMemo(() => {
        const source = documentsProp ?? profileData?.documents ?? [];
        return Array.isArray(source) ? source : [];
    }, [documentsProp, profileData]);

    // Backend stores one document record with files: [] for each upload group.
    // Convert that structure into individual displayable file rows.
    const groupedDocuments = useMemo(() => {
        const groups = DOCUMENT_CATEGORIES.map((category) => ({
            ...category,
            documents: [],
        }));

        documents.forEach((record, recordIndex) => {
            const category = getCategory(record);
            const target = groups.find((item) => item.value === category);
            const files = Array.isArray(record?.files) ? record.files : [];

            files.forEach((file, fileIndex) => {
                target.documents.push({
                    ...file,
                    _id: file?._id || file?.public_id || `${record?._id || recordIndex}-${fileIndex}`,
                    recordId: record?._id,
                    title: record?.title || "Employee document",
                    description: record?.description || "",
                    category,
                    uploadedAt: record?.createdAt || record?.uploadedAt || file?.createdAt,
                    url: getFileUrl(file),
                    fileName: getFileName(file, fileIndex),
                    extension: getFileExtension(file),
                    isImage: isImageFile(file),
                });
            });
        });

        groups.forEach((group) => {
            group.documents.sort(
                (a, b) => new Date(b.uploadedAt || 0).getTime() - new Date(a.uploadedAt || 0).getTime()
            );
        });

        return groups;
    }, [documents]);

    const uploadMutation = useMutation({
        mutationFn: ({ formData }) => {
            if (!employeeId) {
                throw new Error("Employee ID is missing.");
            }
            if (!apis?.uploadDocuments) {
                throw new Error("apis.uploadDocuments is not available.");
            }

            return apis.uploadDocuments({ employeeId, formData });
        },
        onError: (error) => {
            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Documents upload failed. Please try again.";
            setUploadError(message);
            toast.error(message);
        },
        onSuccess: (response) => {
            const result = response?.data?.data || response?.data || {};
            const payload = {
                fields: [
                    "documents",
                ],
            }
            fetchEmployee(payload)
            toast.success(result?.message || "Employee documents uploaded successfully.");
            setIsModalOpen(false);
            setTitle("");
            setDescription("");
            setSelectedFiles([]);
            setUploadError("");
        },
    });

    const isUploading = uploadMutation.isPending ?? uploadMutation.isLoading ?? false;

    const openUploadModal = (category = "identity") => {
        setSelectedCategory(category);
        setTitle("");
        setDescription("");
        setSelectedFiles([]);
        setUploadError("");
        setIsModalOpen(true);
    };

    const closeUploadModal = () => {
        if (isUploading) return;
        setIsModalOpen(false);
        setSelectedFiles([]);
        setUploadError("");
    };

    const handleFileChange = (event) => {
        const files = Array.from(event.target.files || []);
        setUploadError("");

        const allowedFiles = files.filter(
            (file) => file.type === "application/pdf" || file.type.startsWith("image/")
        );
        const invalidCount = files.length - allowedFiles.length;

        if (invalidCount) {
            setUploadError("Only PDF files and images are supported.");
        }

        setSelectedFiles((previous) => {
            const combined = [...previous, ...allowedFiles];
            const unique = combined.filter((file, index, array) =>
                array.findIndex(
                    (item) =>
                        item.name === file.name &&
                        item.size === file.size &&
                        item.lastModified === file.lastModified
                ) === index
            );
            return unique.slice(0, 10);
        });

        if (event.target) event.target.value = "";
    };

    const removeSelectedFile = (index) => {
        setSelectedFiles((previous) => previous.filter((_, fileIndex) => fileIndex !== index));
    };

    const handleUpload = (event) => {
        event.preventDefault();
        setUploadError("");

        if (!title.trim()) {
            setUploadError("Please enter a document title.");
            return;
        }

        if (!selectedFiles.length) {
            setUploadError("Please select at least one PDF or image.");
            return;
        }

        if (selectedFiles.length > 10) {
            setUploadError("You can upload a maximum of 10 files at once.");
            return;
        }

        const formData = new FormData();
        formData.append("title", title.trim());
        formData.append("category", selectedCategory);
        formData.append("description", description.trim());
        selectedFiles.forEach((file) => formData.append("gallery", file));

        uploadMutation.mutate({ formData });
    };

    const handleDelete = async (document) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${document.fileName || document.title}"?`
        );
        if (!confirmed) return;

        try {
            console.log("this is document", document)
            // await onDelete(document);
        } catch (error) {
            toast.error(error?.response?.data?.message || error?.message || "Document could not be deleted.");
        }
    };

    const totalFiles = groupedDocuments.reduce((total, group) => total + group.documents.length, 0);
    const imageCount = groupedDocuments.reduce(
        (total, group) => total + group.documents.filter((file) => file.isImage).length,
        0
    );
    const pdfCount = groupedDocuments.reduce(
        (total, group) => total + group.documents.filter((file) => file.extension === "PDF").length,
        0
    );

    useEffect(() => {
        const payload = {
            fields: [
                "documents",
            ],
        }
        fetchEmployee(payload)
    }, [employee])

    return (
        <div>
            <SectionCardHeader
                title={user?.employeeId._id?.toString() === employeeId.toString() ? "My Documents" : "Employee Documents Management"}
                subtitle={
                    user?.employeeId._id?.toString() === employeeId.toString()
                        ? "View and access your identity, employment, educational and other uploaded documents."
                        : "Upload, organize and manage employee identity, employment, educational and other supporting documents."
                }
                icon={FileText}
                section={section}
                employee={employee}
                onCreate={false}
            >
                {/* <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                        { label: "Total Files", value: totalFiles, icon: FileText },
                        { label: "PDF Files", value: pdfCount, icon: File },
                        { label: "Images", value: imageCount, icon: ImageIcon },
                    ].map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div key={stat.label} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B9EFF]/15 bg-[#155575]/20 text-[#7BC9F0]">
                                    <Icon size={18} />
                                </div>
                                <div>
                                    <p className={`text-xs ${mutedText}`}>{stat.label}</p>
                                    <p className="mt-0.5 text-xl font-semibold text-white">{stat.value}</p>
                                </div>
                            </div>
                        );
                    })}
                </div> */}

                <div className="space-y-4">
                    {groupedDocuments.map((category) => (
                        <div key={category.value} className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.025] px-4 py-3.5">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B9EFF]/15 bg-[#155575]/20 text-[#7BC9F0]">
                                        <FolderOpen size={18} />
                                    </div>
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-sm font-semibold text-white">{category.label}</h3>
                                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-[#A9C8DF]">
                                                {category.documents.length} {category.documents.length === 1 ? "file" : "files"}
                                            </span>
                                        </div>
                                        <p className={`mt-0.5 text-xs ${mutedText}`}>{category.description}</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => openUploadModal(category.value)}
                                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] px-3 py-2 text-xs font-semibold text-white transition hover:border-[#3B9EFF]/40 hover:bg-white/10"
                                >
                                    <Upload size={13} /> Upload
                                </button>
                            </div>

                            <div className="p-3 sm:p-4">
                                {category.documents.length ? (
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {category.documents.map((document) => (
                                            <div
                                                key={document._id}
                                                className="flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.07] bg-[#061426]/55 p-3 transition hover:border-[#3B9EFF]/20"
                                            >
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#3B9EFF]/15 bg-[#155575]/20 text-[#7BC9F0]">
                                                    {document.isImage && document.url ? (
                                                        <img
                                                            src={document.url}
                                                            alt={document.fileName}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <FileText size={19} />
                                                    )}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-sm font-medium text-[#F0F7FF]" title={document.fileName}>
                                                        {document.fileName}
                                                    </p>
                                                    <p className={`mt-1 truncate text-[11px] ${mutedText}`}>
                                                        {document.title} · {document.extension}
                                                        {document.uploadedAt ? ` · ${formatDate1(document.uploadedAt)}` : ""}
                                                    </p>
                                                </div>
                                                <div className="flex shrink-0 items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => document.url && window.open(document.url, "_blank", "noopener,noreferrer")}
                                                        disabled={!document.url}
                                                        title="Preview document"
                                                        className="cursor-pointer rounded-lg border border-[#3B9EFF]/20 p-2 text-[#A9D8F5] transition hover:bg-[#155575]/25 disabled:cursor-not-allowed disabled:opacity-40"
                                                    >
                                                        <Eye size={14} />
                                                    </button>
                                                    {/* <a
                                                        href={document.url || undefined}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        download
                                                        onClick={(event) => !document.url && event.preventDefault()}
                                                        title="Open/download document"
                                                        className={`rounded-lg border border-white/10 p-2 text-[#A9C8DF] transition hover:bg-white/[0.06] ${!document.url ? "pointer-events-none opacity-40" : ""}`}
                                                    >
                                                        <Download size={14} />
                                                    </a> */}
                                                    {/* <button
                                                        type="button"
                                                        onClick={() => handleDelete(document)}
                                                        disabled={true}
                                                        title="Delete document"
                                                        className="rounded-lg border border-rose-400/10 p-2 text-rose-300/80 transition hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-40"
                                                    >
                                                        {1 === 2
                                                            ? <span className="block h-3.5 w-3.5 animate-spin rounded-full border-2 border-rose-300/30 border-t-rose-300" />
                                                            : <Trash2 size={14} />}
                                                    </button> */}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className={`py-5 text-center text-xs ${mutedText}`}>
                                        No documents in this category yet.
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <p className={`mt-4 text-xs leading-5 ${mutedText}`}>
                    Supported formats: PDF and images. Maximum 10 files per upload, 15 MB per file.
                </p>
            </SectionCardHeader>

            {isModalOpen && (
                <ModalWrapper setIsModalOpen={closeUploadModal} title="Upload Employee Documents">
                    <form onSubmit={handleUpload} className="flex-1 overflow-y-auto py-1 space-y-6 text-slate-100">
                        <div className="space-y-5 overflow-y-auto p-5 sm:p-6">
                            <div>
                                <label className={labelClass}>Document Category</label>
                                <select
                                    value={selectedCategory}
                                    onChange={(event) => setSelectedCategory(event.target.value)}
                                    className={inputClass}
                                    disabled={isUploading}
                                >
                                    {DOCUMENT_CATEGORIES.map((category) => (
                                        <option key={category.value} value={category.value}>{category.label}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className={labelClass}>Document Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(event) => setTitle(event.target.value)}
                                    placeholder="e.g. CNIC / Bachelor's Degree / Experience Letters"
                                    maxLength={120}
                                    className={inputClass}
                                    disabled={isUploading}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Description <span className="font-normal text-[#7A9BB8]">(Optional)</span></label>
                                <textarea
                                    value={description}
                                    onChange={(event) => setDescription(event.target.value)}
                                    placeholder="Add a short description..."
                                    rows={3}
                                    maxLength={500}
                                    className={inputClass}
                                    disabled={isUploading}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Select Files</label>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="application/pdf,image/*"
                                    multiple
                                    onChange={handleFileChange}
                                    disabled={isUploading}
                                    className="block w-full cursor-pointer rounded-2xl border border-dashed border-[#3B9EFF]/25 bg-[#061426]/70 p-4 text-sm text-[#B8D4F0] file:mr-3 file:rounded-lg file:border-0 file:bg-[#155575] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:border-[#3B9EFF]/50"
                                />
                                <p className={`mt-2 text-xs ${mutedText}`}>
                                    Select up to 10 PDF files or images. Maximum 15 MB per file.
                                </p>
                            </div>

                            {selectedFiles.length > 0 && (
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-white">Selected files</p>
                                        <span className={`text-xs ${mutedText}`}>{selectedFiles.length}/10 selected</span>
                                    </div>
                                    {selectedFiles.map((file, index) => (
                                        <div key={`${file.name}-${file.size}-${file.lastModified}`} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#155575]/20 text-[#7BC9F0]">
                                                {file.type.startsWith("image/") ? <ImageIcon size={17} /> : <FileText size={17} />}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-xs font-medium text-[#E5F2FC]">{file.name}</p>
                                                <p className={`mt-0.5 text-[11px] ${mutedText}`}>
                                                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeSelectedFile(index)}
                                                disabled={isUploading}
                                                className="rounded-lg p-2 text-rose-300 transition hover:bg-rose-500/10 disabled:opacity-40"
                                                title="Remove selected file"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {uploadError && (
                                <p className="rounded-xl border border-rose-400/20 bg-rose-400/[0.07] px-3 py-2.5 text-xs text-rose-300">
                                    {uploadError}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 bg-[#08182A]/80 p-4 sm:px-6">
                            <button
                                type="button"
                                onClick={closeUploadModal}
                                disabled={isUploading}
                                className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-[#B8D4F0] transition hover:bg-white/[0.05] disabled:opacity-50"
                            >
                                <X size={15} /> Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isUploading || selectedFiles.length === 0 || !title.trim()}
                                className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-950/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isUploading ? (
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                ) : (
                                    <Upload size={15} />
                                )}
                                {isUploading ? "Uploading..." : `Upload ${selectedFiles.length} ${selectedFiles.length === 1 ? "File" : "Files"}`}
                            </button>
                        </div>
                    </form>
                </ModalWrapper>
            )}
        </div>
    );
}

export default EmployeeDocuments;
