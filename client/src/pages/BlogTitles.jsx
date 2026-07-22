import { useState } from "react";
import { Hash, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";
import { useAuth } from "@clerk/clerk-react";
import api, { authConfig } from "../lib/api";

const BlogTitles = () => {
	const blogCategories = [
		"General",
		"Technology",
		"Business",
		"Health",
		"Lifestyle",
		"Education",
		"Travel",
		"Food",
	];

	const [selectedCategory, setSelectedCategory] = useState("General");
	const [input, setInput] = useState("");

	const [loading, setLoading] = useState(false);
	const [content, setContent] = useState("");

	const { getToken } = useAuth();

	const onSubmitHandler = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);
			const prompt = `Generate a blog title for the keyword ${input} in the category ${selectedCategory}`;

			const { data } = await api.post(
				"/api/ai/generate-blog-title",
				{ prompt },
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
					<Sparkles className="w-6 text-[#8E37EB]" />
					<h1 className="text-xl font-semibold">AI Title Generator</h1>
				</div>
				<p className="mt-6 text-sm font-medium">Keyword</p>

				<input
					onChange={(e) => setInput(e.target.value)}
					value={input}
					type="text"
					className="w-full p-2 px-3 mt-3 outline-none text-sm rounded-md border border-gray-300"
					placeholder="The future of artificial intelligence is..."
					required
				/>

				<p className="mt-4 text-sm font-medium">Category</p>

				<div className="mt-3 flex gap-3 flex-wrap sm:max-w-9/11">
					{blogCategories.map((item) => (
						<span
							onClick={() => setSelectedCategory(item)}
							className={`tool-choice text-xs px-4 py-2 border rounded-full cursor-pointer ${selectedCategory === item ? "bg-[#17212b] text-white border-[#17212b]" : "text-gray-500"}`}
							key={item}
						>
							{item}
						</span>
					))}
				</div>
				<br />
				<button
					disabled={loading}
					className="w-full flex justify-center items-center gap-2 bg-[#17212b] text-white px-4 py-3 mt-6 text-sm rounded-xl cursor-pointer hover:bg-[#e85d45]"
				>
					{loading ? (
						<span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
					) : (
						<Hash className="w-5" />
					)}
					Generate title
				</button>
			</form>

			{/* right col */}
			<div className="tool-result w-full max-w-lg p-6 rounded-2xl flex flex-col min-h-96">
				<div className="flex items-center gap-3">
					<Hash className="w-5 h-5 text-[#8E37EB]" />
					<h1 className="text-xl font-semibold">Generated titles</h1>
				</div>

				{!content ? (
					<div className="flex-1 flex justify-center items-center">
						<div className="text-sm flex flex-col items-center gap-5 text-gray-400">
							<Hash className="w-9 h-9" />
							<p>Enter a topic and click "Generated title " to get started</p>
						</div>
					</div>
				) : (
					<div>
						<div className="mt-3 h-full overflow-y-scroll text-sm text-slate-600">
							<div className="reset-tw">
								<Markdown>{content}</Markdown>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default BlogTitles;
