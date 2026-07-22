import { assets } from "../assets/assets";

const Footer = () => {
	return (
		<footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-12 w-full text-gray-500 mt-20 bg-[#17212b] text-slate-300">
			<div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
				<div className="md:max-w-96">
					<img className="h-9" src={assets.logo} alt="logo" />
					<p className="mt-6 text-sm">
						Experience the power of AI with QuickAi. <br /> Transform your
						content creation with our suite of premium AI tools. Write articles,
						generate images, and enhance your workflow.
					</p>
				</div>
				<div className="flex-1 flex items-start md:justify-end gap-20">
					<div>
						<h2 className="font-semibold mb-5 text-white">Company</h2>
						<ul className="text-sm space-y-2">
							<li>
								<a href="#">Home</a>
							</li>
							<li>
								<a href="#">About us</a>
							</li>
							<li>
								<a href="#">Contact us</a>
							</li>
							<li>
								<a href="#">Privacy policy</a>
							</li>
						</ul>
					</div>
					<div>
						<h2 className="font-semibold text-white mb-5">
							Subscribe to our newsletter
						</h2>
						<div className="text-sm space-y-2">
							<p>
								The latest news, articles, and resources, sent to your inbox
								weekly.
							</p>
							<div className="flex items-center gap-2 pt-4">
								<input
									className="border border-white/20 bg-white/10 placeholder-slate-400 focus:ring-2 ring-[#e85d45] outline-none w-full max-w-64 h-10 rounded-lg px-3"
									type="email"
									placeholder="Enter your email"
								/>
								<button className="bg-[#e85d45] w-24 h-10 text-white rounded-lg cursor-pointer hover:bg-[#f0785e]">
									Subscribe
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
			<p className="pt-4 text-center text-xs md:text-sm pb-5">
				Copyright 2026 © Aditya Pandey. All Right Reserved.
			</p>
		</footer>
	);
};

export default Footer;
