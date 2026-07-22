import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Hero = () => {
	const navigate = useNavigate();
	return (
		<div className="landing-grid hero-glow px-5 sm:px-20 xl:px-32 relative inline-flex flex-col w-full justify-center min-h-[720px] pt-20 overflow-hidden">
			<div className="reveal text-center mb-8">
				<p className="section-kicker mb-5">Your creative co-pilot</p>
				<h1 className="display-font text-4xl sm:text-6xl md:text-7xl 2xl:text-8xl font-semibold mx-auto leading-[1.02] tracking-tight">
					Make room for <br />
					<span className="text-[#e85d45]">better ideas.</span>
				</h1>
				<p className="mt-6 max-w-xs sm:max-w-xl 2xl:max-w-2xl m-auto text-base sm:text-lg text-slate-600">
					QuickAi turns the blank page into a launchpad. Write, design, refine,
					and ship your next great piece of work.
				</p>
			</div>

			<div
				className="reveal flex flex-wrap justify-center gap-3 text-sm max-sm:text-xs"
				style={{ animationDelay: "120ms" }}
			>
				<button
					onClick={() => navigate("/ai")}
					className="bg-[#17212b] text-white px-7 py-3.5 rounded-full hover:bg-[#e85d45] active:scale-95 cursor-pointer"
				>
					Start creating <span aria-hidden="true">↗</span>
				</button>
				<button
					onClick={() =>
						document
							.getElementById("tools")
							?.scrollIntoView({ behavior: "smooth" })
					}
					className="bg-white/80 px-7 py-3.5 rounded-full border border-slate-900/15 hover:border-[#e85d45] active:scale-95 cursor-pointer"
				>
					Explore the toolkit
				</button>
			</div>

			<div
				className="reveal flex items-center gap-3 mt-10 mx-auto text-sm text-slate-600"
				style={{ animationDelay: "220ms" }}
			>
				<img src={assets.user_group} alt="" className="h-8" /> Trusted by 10k+
				people!
			</div>
			<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(780px,90%)] h-2 rounded-full bg-[#e85d45]/20" />
		</div>
	);
};

export default Hero;
