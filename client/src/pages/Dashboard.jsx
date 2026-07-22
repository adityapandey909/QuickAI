import { useEffect, useState } from "react";
import { Protect, useAuth } from "@clerk/clerk-react";
import {
	ArrowUpRight,
	FileText,
	Gem,
	Hash,
	Image,
	Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import CreationItem from "../components/CreationItem";
import toast from "react-hot-toast";
import api, { authConfig } from "../lib/api";

const Dashboard = () => {
	const [creations, setCreations] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const { getToken } = useAuth();
	const quickActions = [
		{
			label: "Write an article",
			detail: "Turn a thought into a draft",
			to: "/ai/write-article",
			Icon: FileText,
			color: "#e85d45",
		},
		{
			label: "Find a title",
			detail: "Give your next post a hook",
			to: "/ai/blog-titles",
			Icon: Hash,
			color: "#6e8f7e",
		},
		{
			label: "Create an image",
			detail: "Make a visual from words",
			to: "/ai/generate-images",
			Icon: Image,
			color: "#d59a42",
		},
	];

	const getDashboardData = async () => {
		try {
			setError("");
			const { data } = await api.get(
				"/api/user/get-user-creations",
				await authConfig(getToken),
			);

			if (data.success) {
				setCreations(data.creations);
			} else {
				const message = data.message || "We could not load your creations.";
				setError(message);
				toast.error(message);
			}
		} catch (error) {
			setError("We could not load your creations. Please try again.");
			toast.error(error.message || "Unable to load dashboard");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		getDashboardData();
	}, []);

	return (
		<div className="h-full overflow-y-scroll p-5 sm:p-8">
			<div className="mb-8">
				<p className="section-kicker mb-2">Your workspace</p>
				<h1 className="display-font text-3xl font-semibold text-slate-800">
					Good to see you back.
				</h1>
				<p className="mt-1 text-sm text-slate-500">
					Pick up where your next idea starts.
				</p>
			</div>
			<div className="flex justify-start gap-4 flex-wrap">
				{/* Total Creations Card */}
				<div className="app-panel flex justify-between items-center w-full sm:w-72 p-4 px-6 rounded-2xl">
					<div className="text-slate-600">
						<p className="text-sm">Total Creations</p>
						<h2 className="text-xl font-semibold">{creations.length}</h2>
					</div>
					<div className="w-10 h-10 rounded-lg bg-[#e85d45] text-white flex justify-center items-center">
						<Sparkles className="w-5 text-white" />
					</div>
				</div>

				{/* Active Plan Card */}
				<div className="app-panel flex justify-between items-center w-full sm:w-72 p-4 px-6 rounded-2xl">
					<div className="text-slate-600">
						<p className="text-sm">Active Plan</p>
						<h2 className="text-xl font-semibold">
							<Protect plan="premium" fallback="Free">
								Premium
							</Protect>
						</h2>
					</div>
					<div className="w-10 h-10 rounded-lg bg-[#6e8f7e] text-white flex justify-center items-center">
						<Gem className="w-5 text-white" />
					</div>
				</div>
			</div>

			<div className="mt-10">
				<p className="section-kicker mb-1">Start here</p>
				<p className="text-lg font-semibold text-slate-800 mb-4">
					Make something useful
				</p>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					{quickActions.map(({ label, detail, to, Icon, color }) => (
						<Link
							key={to}
							to={to}
							className="app-panel group rounded-2xl p-5 hover:-translate-y-1 hover:border-[#e85d45]/40"
						>
							<div className="flex items-start justify-between">
								<span
									className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
									style={{ backgroundColor: color }}
								>
									<Icon className="h-5 w-5" />
								</span>
								<ArrowUpRight className="h-5 w-5 text-slate-400 group-hover:text-[#e85d45]" />
							</div>
							<p className="mt-5 font-semibold text-slate-800">{label}</p>
							<p className="mt-1 text-sm text-slate-500">{detail}</p>
						</Link>
					))}
				</div>
			</div>

			{loading ? (
				<div className="flex justify-center items-center h-3/4">
					<div className="animate-spin rounded-full h-10 w-10 border-3 border-[#e85d45] border-t-transparent"></div>
				</div>
			) : error ? (
				<div className="app-panel rounded-2xl p-10 text-center max-w-xl mt-10">
					<p className="text-sm text-slate-600">{error}</p>
					<button
						onClick={getDashboardData}
						className="mt-4 rounded-full bg-[#17212b] px-5 py-2 text-sm text-white hover:bg-[#e85d45]"
					>
						Try again
					</button>
				</div>
			) : (
				<div className="space-y-3">
					<div className="flex items-end justify-between mt-10 mb-4">
						<div>
							<p className="section-kicker mb-1">Library</p>
							<p className="text-lg font-semibold text-slate-800">
								Recent creations
							</p>
						</div>
						<p className="text-xs text-slate-500">{creations.length} saved</p>
					</div>
					{creations.length ? (
						creations.map((item) => <CreationItem key={item.id} item={item} />)
					) : (
						<div className="app-panel rounded-2xl p-10 text-center text-sm text-slate-500">
							Your first creation is waiting to happen.
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default Dashboard;
