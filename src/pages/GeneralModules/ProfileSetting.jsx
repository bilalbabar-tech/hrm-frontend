
import { useRef, useState } from "react";
import { useGetProfile } from "../../hooks/useGetProfile.js";
import {
    UserRound,
    Mail,
    BadgeCheck,
    Camera,
    LockKeyhole,
    Eye,
    EyeOff,
    KeyRound,
    ShieldCheck,
    Save,
    AlertCircle,
    CheckCircle2,
    LoaderCircle,
} from "lucide-react";
import SectionCardHeader from "../../components/SectionCardHeader";
import DetailItem from "../../components/DetailItem";
import { useSelector } from "react-redux";
import { getAvatarData } from "../../utils/helper";
import apis from "../../apis";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

const Settings = () => {
    const { getProfile, isFetchingProfile } = useGetProfile();
    const { user } = useSelector((state) => state.auth);
    const fileInputRef = useRef(null);
    const [profileData, setProfileData] = useState(user?.employeeId);
    const [profileImage, setProfileImage] = useState(user?.employeeId?.profilePhotoUrl?.url || null)
    const [previewImage, setPreviewImage] = useState(null);
    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [passwordMessage, setPasswordMessage] = useState({
        type: "",
        text: "",
    });

    const mutedText = "text-[#7A9BB8]";

    const employeeId = user?.employeeId?._id;

    const { mutate: updateProfileImage, isPending: isUpdatingProfileImage } = useMutation({
        mutationFn: (formData) => apis.updateProfileImage(employeeId, formData),
        onError: (error) => {
            console.error("Failed to update profile picture:", error);
            toast.error(error || "Failed to update profile picture.");
            setPreviewImage(null);
        },
        onSuccess: ({ data }) => {
            toast.success(data?.data?.message)
            getProfile()
            setPreviewImage(null);
            setProfileImage(data?.data?.profilePhotoUrl?.url)
        },
    });

    const { mutate: updatePassword, isPending: isUpdatingPassword } = useMutation({
        mutationFn: (payload) => apis.updatePassword(payload),
        onError: (error) => {
            console.error("Failed to update password:", error);
            setPasswordMessage({ type: "error", text: error });
        },
        onSuccess: ({ data }) => {
            setPasswordMessage({ type: "success", text: data.data.message });
            setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
        },
    });

    const handleImageChange = async (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.")
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must not exceed 5MB.")
            e.target.value = "";
            return;
        }

        const formData = new FormData();
        formData.append("profilePhoto", file);
        updateProfileImage(formData);
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setPasswordMessage({ type: "", text: "" });
    };

    const togglePasswordVisibility = (field) => {
        setShowPasswords((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        setPasswordMessage({ type: "", text: "" });

        const {
            currentPassword,
            newPassword,
            confirmPassword,
        } = passwordData;

        if (!currentPassword || !newPassword || !confirmPassword) {
            setPasswordMessage({ type: "error", text: "Please fill in all password fields." });
            return;
        }

        if (newPassword.length < 8) {
            setPasswordMessage({ type: "error", text: "New password must be at least 8 characters long." });
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordMessage({ type: "error", text: "New password and confirm password do not match." });
            return;
        }

        if (currentPassword === newPassword) {
            setPasswordMessage({ type: "error", text: "New password must be different from your current password." });
            return;
        }

        const payload = {
            currentPassword,
            newPassword,
            confirmPassword,
        }
        updatePassword(payload);
    };

    const passwordFields = [
        {
            name: "currentPassword",
            label: "Current Password",
            key: "current",
            placeholder: "Enter current password",
        },
        {
            name: "newPassword",
            label: "New Password",
            key: "new",
            placeholder: "Enter new password",
        },
        {
            name: "confirmPassword",
            label: "Confirm New Password",
            key: "confirm",
            placeholder: "Confirm new password",
        },
    ];

    const passwordInputClass =
        "w-full rounded-xl border border-[#244663] bg-[#061426]/70 px-4 py-3 pr-11 text-sm text-[#E2EDF8] outline-none transition placeholder:text-[#66839D] focus:border-[#3B9EFF]/60 focus:ring-2 focus:ring-[#3B9EFF]/10";

    return (
        <div className="space-y-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#244663] bg-[#061426]/70 p-5 shadow-[0_12px_35px_rgba(2,8,23,0.2)] backdrop-blur-xl sm:p-7">
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#3B9EFF]/[0.07] blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-cyan-400/[0.05] blur-3xl" />

                <div className="relative flex flex-col items-center text-center">
                    {/* Profile Image */}
                    {/* <div className="group relative mb-4">
                        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-[#3B9EFF]/40 bg-gradient-to-br from-[#155575] to-[#0E6B83] p-1 shadow-[0_0_30px_rgba(59,158,255,0.12)] sm:h-32 sm:w-32">
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt="Employee Profile"
                                    className="h-full w-full rounded-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0A2035] text-3xl font-bold tracking-wider text-[#79C8F0]">
                                    {getAvatarData(profileData?.name).initials}
                                </div>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="cursor-pointer absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#061426] bg-gradient-to-r from-[#155575] to-[#0E6B83] text-white shadow-lg transition hover:scale-105 hover:brightness-110"
                            title="Change profile picture"
                        >
                            <Camera size={16} />
                        </button>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                            disabled={isUpdatingProfileImage}
                        />
                    </div> */}
                    <div className="group relative mb-4">
                        <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-[#3B9EFF]/40 bg-gradient-to-br from-[#155575] to-[#0E6B83] p-1 shadow-[0_0_30px_rgba(59,158,255,0.12)] sm:h-32 sm:w-32">
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt="Employee Profile"
                                    className={`h-full w-full rounded-full object-cover transition-opacity duration-300 ${isUpdatingProfileImage ? "opacity-40" : "opacity-100"
                                        }`}
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0A2035] text-3xl font-bold tracking-wider text-[#79C8F0]">
                                    {getAvatarData(profileData?.name || "").initials}
                                </div>
                            )}

                            {/* Upload Loading Overlay */}
                            {isUpdatingProfileImage && (
                                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-full bg-[#061426]/70 backdrop-blur-[2px]">
                                    <LoaderCircle
                                        size={30}
                                        className="animate-spin text-[#79C8F0]"
                                    />
                                    <span className="mt-1 text-[10px] font-semibold tracking-wide text-white">
                                        Uploading...
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Change Profile Picture */}
                        {
                            isUpdatingProfileImage ? null
                                :
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={isUpdatingProfileImage}
                                    className="cursor-pointer absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#061426] bg-gradient-to-r from-[#155575] to-[#0E6B83] text-white shadow-lg transition hover:scale-105 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                                    title="Change profile picture"
                                >
                                    <Camera size={16} />
                                </button>
                        }

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                            disabled={isUpdatingProfileImage}
                        />
                    </div>
                    <h2 className="text-xl font-semibold text-[#F0F7FF] sm:text-2xl capitalize">
                        {profileData?.name || "Employee Name"}
                    </h2>
                    <p className="mt-1 text-sm text-[#79C8F0] capitalize">
                        {profileData?.designation || "Employee"}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                        {profileData?.empPrefix && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B9EFF]/20 bg-[#155575]/20 px-3 py-1 text-[11px] font-medium text-[#A9DDF8]">
                                <BadgeCheck size={13} />
                                {profileData.empPrefix}
                            </span>
                        )}
                        {profileData?.workingStatus && (
                            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1 text-[11px] font-medium capitalize text-emerald-300">
                                {profileData.workingStatus}
                            </span>
                        )}
                    </div>

                    <p className={`mt-3 text-xs ${mutedText}`}>
                        Manage your profile picture and account security.
                    </p>
                </div>
            </div>

            <SectionCardHeader
                title="Personal Information"
                subtitle="Your personal and contact details. These details are managed by the HR department."
                icon={UserRound}
                section="settingsPersonalInformation"
                hidden={true}
            >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-2">
                    <DetailItem
                        label="Full Name"
                        value={profileData?.name}
                        icon={UserRound}
                    />
                    <DetailItem
                        label="Email Address"
                        value={profileData?.email}
                        icon={Mail}
                        check={true}
                    />
                </div>
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#3B9EFF]/15 bg-[#155575]/10 p-3">
                    <ShieldCheck
                        size={16}
                        className="mt-0.5 shrink-0 text-[#79C8F0]"
                    />
                    <p className="text-xs leading-5 text-[#8EABC4]">
                        Your employee information is read-only. For any changes
                        to your personal or employment details, please contact
                        your HR department.
                    </p>
                </div>
            </SectionCardHeader>

            <SectionCardHeader
                title="Change Password"
                subtitle="Update your account password to keep your account secure."
                icon={LockKeyhole}
                section="settingsChangePassword"
                hidden={true}
            >
                <form onSubmit={handlePasswordSubmit}>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {passwordFields.map((field, index) => (
                            <div
                                key={field.name}
                                className={index === 2 ? "md:col-span-2" : ""}
                            >
                                <label
                                    htmlFor={field.name}
                                    className="mb-2 block text-xs font-medium text-[#A9C3D9]"
                                >
                                    {field.label}
                                </label>
                                <div className="relative">
                                    <input
                                        id={field.name}
                                        name={field.name}
                                        type={
                                            showPasswords[field.key]
                                                ? "text"
                                                : "password"
                                        }
                                        value={passwordData[field.name]}
                                        onChange={handlePasswordChange}
                                        placeholder={field.placeholder}
                                        autoComplete="new-password"
                                        className={passwordInputClass}
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            togglePasswordVisibility(field.key)
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A9BB8] transition hover:text-[#79C8F0]"
                                        tabIndex={-1}
                                    >
                                        {showPasswords[field.key] ? (
                                            <EyeOff size={17} />
                                        ) : (
                                            <Eye size={17} />
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Password Guidelines */}
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#244663]/70 bg-white/[0.025] p-3">
                        <KeyRound
                            size={16}
                            className="mt-0.5 shrink-0 text-[#79C8F0]"
                        />
                        <div>
                            <p className="text-xs font-medium text-[#C5D9EA]">
                                Password Requirements
                            </p>
                            <p className="mt-1 text-xs leading-5 text-[#7A9BB8]">
                                Use at least 8 characters. Choose a strong
                                password that you have not used before.
                            </p>
                        </div>
                    </div>

                    {/* Success / Error Message */}
                    {passwordMessage.text && (
                        <div
                            className={`mt-4 flex items-start gap-2 rounded-xl border p-3 ${passwordMessage.type === "success"
                                ? "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300"
                                : "border-rose-400/20 bg-rose-400/[0.07] text-rose-300"
                                }`}
                        >
                            {passwordMessage.type === "success" ? (
                                <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                            ) : (
                                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                            )}
                            <p className="text-xs leading-5">
                                {passwordMessage.text}
                            </p>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="mt-5 flex flex-wrap justify-end border-t border-white/[0.07] pt-4">
                        <button
                            type="submit"
                            disabled={isUpdatingPassword}
                            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-950/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Save size={16} />
                            {isUpdatingPassword
                                ? "Updating Password..."
                                : "Change Password"}
                        </button>
                    </div>
                </form>
            </SectionCardHeader>
        </div>
    );
}

export default Settings;
