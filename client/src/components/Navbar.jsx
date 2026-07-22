import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

const Navbar = () => {
	const navigate = useNavigate();
	const { user } = useUser();
	const { openSignIn } = useClerk();
	return (
		<div className="fixed z-5 w-full border-b border-slate-900/5 bg-[#fbfaf7]/80 backdrop-blur-xl flex justify-between items-center py-4 px-5 sm:px-20 xl:px-32">
			<img
				src={assets.logo}
				alt="logo"
				className="w-32 sm:w-40 cursor-pointer"
				onClick={() => navigate("/")}
			/>

			{user ? (
				<UserButton />
			) : (
				<button
					onClick={openSignIn}
					className="flex items-center gap-2 rounded-full text-sm cursor-pointer bg-[#17212b] text-white px-5 sm:px-7 py-2.5 hover:bg-[#e85d45]"
				>
					Get Started <ArrowRight className="w-4 h-4" />
				</button>
			)}
		</div>
	);
};

export default Navbar;
