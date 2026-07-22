import { useState } from "react";
import { Image, Sparkles } from "lucide-react";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import api, { authConfig } from "../lib/api";

const GenerateImages = () => {
	const imageStyle = [
		"Realistic",
		"Ghibli style",
		"Anime style",
		"Cartoon style",
		"Fantasy style",
		"Realistic style",
		"3D style",
		"Portrait style",
	];
	const [selectedStyle, setSelectedStyle] = useState("Realistic");
	const [input, setInput] = useState("");
	const [publish, setPublish] = useState(false);
	const [loading, setLoading] = useState(false);
	const [content, setContent] = useState("");

	const { getToken } = useAuth();
	const onSubmitHandler = async (e) => {
		e.preventDefault();

		try {
			setLoading(true);

			const prompt = `Generate an image of ${input} in the style ${selectedStyle}`;

			const { data } = await api.post(
				"/api/ai/generate-image",
				{ prompt, publish },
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
					<Sparkles className="w-6 text-[#00AD25]" />
					<h1 className="text-xl font-semibold">AI Image Generator</h1>
				</div>
				<p className="mt-6 text-sm font-medium">Describe Your Image</p>

				<textarea
					onChange={(e) => setInput(e.target.value)}
					value={input}
					rows={4}
					className="w-full p-2 px-3 mt-3 outline-none text-sm rounded-md border border-gray-300"
					placeholder="Describe what you want to see in the image..."
					required
				/>

				<p className="mt-4 text-sm font-medium">Style</p>

				<div className="mt-3 flex gap-3 flex-wrap sm:max-w-9/11">
					{imageStyle.map((item) => (
						<span
							onClick={() => setSelectedStyle(item)}
							className={`tool-choice text-xs px-4 py-2 border rounded-full cursor-pointer ${selectedStyle === item ? "bg-[#17212b] text-white border-[#17212b]" : "text-gray-500"}`}
							key={item}
						>
							{item}
						</span>
					))}
				</div>

				<div className="my-6 flex items-center gap-2">
					<label className="relative cursor-pointer">
						<input
							type="checkbox"
							onChange={(e) => setPublish(e.target.checked)}
							checked={publish}
							className="sr-only peer"
						/>

						<div className="w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition"></div>

						<span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4"></span>
					</label>
					<p className="text-sm">Make this image Public</p>
				</div>

				<button
					disabled={loading}
					className="w-full flex justify-center items-center gap-2 bg-[#17212b] text-white px-4 py-3 mt-6 text-sm rounded-xl cursor-pointer hover:bg-[#e85d45]"
				>
					{loading ? (
						<span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
					) : (
						<Image className="w-5" />
					)}
					Generate Image
				</button>
			</form>

			{/* right col */}
			<div className="tool-result w-full max-w-lg p-6 rounded-2xl flex flex-col min-h-96">
				<div className="flex items-center gap-3">
					<Image className="w-5 h-5 text-[#00AD25]" />
					<h1 className="text-xl font-semibold">Generated image</h1>
				</div>

				{!content ? (
					<div className="flex-1 flex justify-center items-center">
						<div className="text-sm flex flex-col items-center gap-5 text-gray-400">
							<Image className="w-9 h-9" />
							<p>Enter a topic and click "Generated image " to get started</p>
						</div>
					</div>
				) : (
					<div className="mt-3 h-full">
						<img
							src={content}
							alt="Generated result"
							className="w-full max-h-[480px] object-contain rounded-xl"
						/>
					</div>
				)}
			</div>
		</div>
	);
};

export default GenerateImages;
