import { Scissors, Sparkles } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import api, { authConfig } from "../lib/api";
import { validateFile } from "../lib/files";

const RemoveObject = () => {
	const [input, setInput] = useState("");
	const [object, setObject] = useState("");

	const [loading, setLoading] = useState(false);
	const [content, setContent] = useState("");

	const { getToken } = useAuth();
	const onFileChange = (event) => {
		const file = event.target.files?.[0];
		const error = validateFile(file, {
			accept: ["image/jpeg", "image/png", "image/webp"],
			maxSize: 10 * 1024 * 1024,
		});
		if (error) {
			toast.error(error);
			return;
		}
		setInput(file);
	};
	const onSubmitHandler = async (e) => {
		e.preventDefault();
		if (object.trim().split(/\s+/).length > 1) {
			toast("Please enter only one object name");
			return;
		}
		try {
			setLoading(true);

			const formData = new FormData();
			formData.append("image", input);
			formData.append("object", object);

			const { data } = await api.post(
				"/api/ai/remove-image-object",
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
		} finally {
			setLoading(false);
		}
	};
	return (
		<div className="tool-page h-full overflow-y-scroll p-5 sm:p-8 flex items-start flex-wrap gap-5 text-slate-700">
			{/* left col */}
			<form
				onSubmit={onSubmitHandler}
				className="tool-config w-full max-w-lg p-6 rounded-2xl"
			>
				<div className="flex items-center gap-3">
					<Sparkles className="w-6 text-[#4A7AFF]" />
					<h1 className="text-xl font-semibold">Object Removal</h1>
				</div>
				<p className="mt-6 text-sm font-medium">Upload image</p>

				<input
					onChange={onFileChange}
					type="file"
					accept="image/*"
					className="w-full p-2 px-3 mt-3 outline-none text-sm rounded-md border border-gray-300 text-gray-600"
					required
				/>
				{input && (
					<p className="mt-2 text-xs font-medium text-[#6e8f7e]">
						Selected: {input.name}
					</p>
				)}

				<p className="mt-6 text-sm font-medium">
					Describe object name to remove
				</p>

				<textarea
					onChange={(e) => setObject(e.target.value)}
					value={object}
					rows={4}
					className="w-full p-2 px-3 mt-3 outline-none text-sm rounded-md border border-gray-300"
					placeholder="e.g., watch or spoon, Only single object name"
					required
				/>

				<button
					disabled={loading}
					className="w-full flex justify-center items-center gap-2 bg-[#17212b] text-white px-4 py-3 mt-6 text-sm rounded-xl cursor-pointer hover:bg-[#e85d45]"
				>
					{loading ? (
						<span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
					) : (
						<Scissors className="w-5" />
					)}
					Remove object
				</button>
			</form>

			{/* right col */}
			<div className="tool-result w-full max-w-lg p-6 rounded-2xl flex flex-col min-h-96">
				<div className="flex items-center gap-3">
					<Scissors className="w-5 h-5 text-[#4A7AFF]" />
					<h1 className="text-xl font-semibold">Processed Image</h1>
				</div>

				{!content ? (
					<div className="flex-1 flex justify-center items-center">
						<div className="text-sm flex flex-col items-center gap-5 text-gray-400">
							<Scissors className="w-9 h-9" />
							<p>Upload an image and click "Remove Object " to get started</p>
						</div>
					</div>
				) : (
					<img
						src={content}
						alt="Object removed result"
						className="mt-3 w-full max-h-[480px] object-contain rounded-xl"
					/>
				)}
			</div>
		</div>
	);
};

export default RemoveObject;
