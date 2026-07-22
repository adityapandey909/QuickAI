import { useEffect, useState } from "react";
import { useAuth, useUser } from "@clerk/clerk-react";
import { Heart } from "lucide-react";
import toast from "react-hot-toast";
import api, { authConfig } from "../lib/api";

const Community = () => {
	const [creations, setCreations] = useState([]);
	const { user } = useUser();
	const [loading, setLoading] = useState(true);
	const [likingId, setLikingId] = useState(null);
	const { getToken } = useAuth();

	const fetchCreations = async () => {
		try {
			const { data } = await api.get(
				"/api/user/get-published-creations",
				await authConfig(getToken),
			);

			if (data.success) {
				setCreations(data.creations);
			} else {
				toast.error(data.message);
			}
		} catch (error) {
			toast.error(error.message);
		}
		setLoading(false);
	};

	const imageLikeToggle = async (id) => {
		if (likingId === id) return;
		const current = creations.find((creation) => creation.id === id);
		if (!current) return;
		const liked = current.likes.includes(user.id);
		setLikingId(id);
		setCreations((items) =>
			items.map((creation) =>
				creation.id === id
					? {
							...creation,
							likes: liked
								? creation.likes.filter((like) => like !== user.id)
								: [...creation.likes, user.id],
						}
					: creation,
			),
		);
		try {
			const { data } = await api.post(
				"/api/user/toggle-like-creations",
				{ id },
				await authConfig(getToken),
			);
			if (data.success) {
				toast.success(data.message);
			} else {
				setCreations((items) =>
					items.map((creation) => (creation.id === id ? current : creation)),
				);
				toast.error(data.message);
			}
		} catch (error) {
			setCreations((items) =>
				items.map((creation) => (creation.id === id ? current : creation)),
			);
			toast.error(error.message);
		} finally {
			setLikingId(null);
		}
	};

	useEffect(() => {
		if (user) {
			fetchCreations();
		}
	}, [user]);

	return !loading ? (
		<div className="flex-1 h-full flex flex-col gap-5 p-5 sm:p-8">
			<div>
				<p className="section-kicker mb-2">Shared studio</p>
				<h1 className="display-font text-3xl font-semibold text-slate-800">
					Community creations
				</h1>
				<p className="mt-1 text-sm text-slate-500">
					Find inspiration, then make it your own.
				</p>
			</div>
			<div className="app-panel flex-1 w-full rounded-2xl overflow-y-scroll p-2">
				{creations.length === 0 && (
					<p className="p-10 text-center text-sm text-slate-500">
						No public creations yet. Check back soon.
					</p>
				)}
				{creations.map((creation, index) => (
					<div
						key={index}
						className="relative group inline-block align-top p-2 w-full sm:w-1/2 lg:w-1/3"
					>
						<img
							src={creation.content}
							alt=""
							className="w-full aspect-square object-cover rounded-xl"
						/>

						<div className="absolute bottom-2 top-2 right-2 left-2 flex gap-2 items-end justify-end group-hover:justify-between p-3 group-hover:bg-gradient-to-b from-transparent to-black/80 text-white rounded-xl">
							<p className="text-sm hidden group-hover:block">
								{creation.prompt}
							</p>
							<div className="flex gap-1 items-center">
								<p>{creation.likes.length}</p>
								<Heart
									onClick={() => imageLikeToggle(creation.id)}
									className={`min-w-5 h-5 hover:scale-110 cursor-pointer ${likingId === creation.id ? "animate-pulse" : ""} ${creation.likes.includes(user.id) ? "fill-red-500 text-red-500" : "text-white"}`}
								/>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	) : (
		<div className="flex justify-center items-center h-full">
			<span className="mt-3 h-full overflow-y-scroll text-sm text-slate-600"></span>
		</div>
	);
};

export default Community;
