import { AiToolsData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const AiTools = () => {
	const navigate = useNavigate();
	const { user } = useUser();
	return (
		<div id="tools" className="px-5 sm:px-20 xl:px-32 py-28">
			<div className="text-center">
				<p className="section-kicker mb-3">A little extra brainpower</p>
				<h2 className="display-font text-slate-800 text-4xl sm:text-5xl font-semibold">
					Powerful AI Tools
				</h2>
				<p className="text-gray-500 max-w-lg mx-auto">
					Everything you need to create, enhance, and optimize your content with
					cutting-edge AI technology.
				</p>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12 max-w-6xl mx-auto">
				{AiToolsData.map((tool, index) => (
					<div
						key={index}
						className="tool-card group p-7 rounded-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
						onClick={() => user && navigate(tool.path)}
					>
						<tool.Icon
							className="w-12 h-12 p-3 text-white rounded-xl"
							style={{
								background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`,
							}}
						/>
						<h3 className="mt-6 mb-3 text-lg font-semibold text-slate-800 group-hover:text-[#e85d45]">
							{tool.title}
						</h3>
						<p className="text-gray-400 text-sm max-w-[95%]">
							{tool.description}
						</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default AiTools;
