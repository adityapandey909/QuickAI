import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { Menu, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { SignIn, useUser } from "@clerk/clerk-react";

const Layout = () => {
	const navigate = useNavigate();
	const [sidebar, setSidebar] = useState(false);
	const { user } = useUser();
	return user ? (
		<div className="flex flex-col items-start justify-start h-screen bg-[#f3f5f2]">
			<nav className="w-full px-5 sm:px-8 min-h-16 flex items-center justify-between border-b border-[#dfe6e1] bg-[#fbfaf7]">
				<img
					className="cursor-pointer w-32 sm:w-44"
					src={assets.logo}
					alt=""
					onClick={() => navigate("/")}
				/>
				{sidebar ? (
					<X
						onClick={() => setSidebar(false)}
						className="w-6 h-6 text-gray-600 sm:hidden"
					/>
				) : (
					<Menu
						onClick={() => setSidebar(true)}
						className="w-6 h-6 text-gray-600 sm:hidden"
					/>
				)}
			</nav>
			<div className="flex-1 w-full flex h-[calc(100vh-64px)]">
				<Sidebar sidebar={sidebar} setSidebar={setSidebar} />
				<div className="flex-1 min-w-0 app-surface">
					<Outlet />
				</div>
			</div>
		</div>
	) : (
		<div className="flex items-center justify-center h-screen">
			<SignIn />
		</div>
	);
};

export default Layout;
