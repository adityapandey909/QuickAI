import { FileText, Sparkles } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";
import Markdown from "react-markdown";
import api, { authConfig } from "../lib/api";
import { validateFile } from "../lib/files";

const ReviewResume = () => {
	const [input, setInput] = useState("");
	const [loading, setLoading] = useState(false);
	const [content, setContent] = useState("");

	const { getToken } = useAuth();
	const onFileChange = (event) => {
		const file = event.target.files?.[0];
		const error = validateFile(file, {
			accept: ["application/pdf"],
			maxSize: 5 * 1024 * 1024,
		});
		if (error) {
			toast.error(error);
			return;
		}
		setInput(file);
	};
	const onSubmitHandler = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);

			const formData = new FormData();
			formData.append("resume", input);

			const { data } = await api.post(
				"/api/ai/resume-review",
				formData,
				await authConfig(getToken),
			);

			if (data.success) {
				setContent(data.content);
			} else {
				toast.error(data.message);
			}
		} catch (error) {
			toast.error(error.message);
		}
		setLoading(false);
	};
	return (
		<div className="tool-page h-full overflow-y-scroll p-5 sm:p-8 flex items-start flex-wrap gap-5 text-slate-700">
			{/* left col */}
			<form
				onSubmit={onSubmitHandler}
				className="tool-config w-full max-w-lg p-6 rounded-2xl"
			>
				<div className="flex items-center gap-3">
					<Sparkles className="w-6 text-[#00DA83]" />
					<h1 className="text-xl font-semibold">Resume Review</h1>
				</div>
				<p className="mt-6 text-sm font-medium">Upload Resume</p>

				<input
					onChange={onFileChange}
					type="file"
					accept="application/pdf"
					className="w-full p-2 px-3 mt-3 outline-none text-sm rounded-md border border-gray-300 text-gray-600"
					required
				/>

				<p className="text-xs text-gray-500 font-light mt-1">
					Supports PDF resume only.
				</p>
				{input && (
					<p className="mt-2 text-xs font-medium text-[#6e8f7e]">
						Selected: {input.name}
					</p>
				)}

				<button
					disabled={loading}
					className="w-full flex justify-center items-center gap-2 bg-[#17212b] text-white px-4 py-3 mt-6 text-sm rounded-xl cursor-pointer hover:bg-[#e85d45]"
				>
					{loading ? (
						<span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
					) : (
						<FileText className="w-5" />
					)}
					Review Resume
				</button>
			</form>

			{/* right col */}
			<div className="tool-result w-full max-w-lg p-6 rounded-2xl flex flex-col min-h-96 max-h-[600px]">
				<div className="flex items-center gap-3">
					<FileText className="w-5 h-5 text-[#00DA83]" />
					<h1 className="text-xl font-semibold">Analysis Results</h1>
				</div>

				{!content ? (
					<div className="flex-1 flex justify-center items-center">
						<div className="text-sm flex flex-col items-center gap-5 text-gray-400">
							<FileText className="w-9 h-9" />
							<p>Upload a resume and click "Review Resume " to get started</p>
						</div>
					</div>
				) : (
					<div className="mt-3 h-full overflow-y-scroll text-sm text-slate-600">
						<div className="reset-tw">
							<Markdown>{content}</Markdown>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default ReviewResume;
