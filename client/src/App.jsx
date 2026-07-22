import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const Home = lazy(() => import("./pages/Home"));
const Layout = lazy(() => import("./pages/Layout"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const WriteArticle = lazy(() => import("./pages/WriteArticle"));
const BlogTitles = lazy(() => import("./pages/BlogTitles"));
const GenerateImages = lazy(() => import("./pages/GenerateImages"));
const RemoveBackground = lazy(() => import("./pages/RemoveBackground"));
const RemoveObject = lazy(() => import("./pages/RemoveObject"));
const ReviewResume = lazy(() => import("./pages/ReviewResume"));
const Community = lazy(() => import("./pages/Community"));

const LoadingScreen = () => (
	<div className="min-h-screen flex items-center justify-center bg-[#fbfaf7]">
		<div className="text-center">
			<div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#e85d45]/20 border-t-[#e85d45]" />
			<p className="mt-4 text-sm text-slate-500">Preparing your workspace...</p>
		</div>
	</div>
);

const App = () => {
	return (
		<div>
			<Toaster position="top-right" toastOptions={{ duration: 3500 }} />
			<Suspense fallback={<LoadingScreen />}>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/ai" element={<Layout />}>
						<Route index element={<Dashboard />} />
						<Route path="write-article" element={<WriteArticle />} />
						<Route path="blog-titles" element={<BlogTitles />} />
						<Route path="generate-images" element={<GenerateImages />} />
						<Route path="remove-background" element={<RemoveBackground />} />
						<Route path="remove-object" element={<RemoveObject />} />
						<Route path="review-resume" element={<ReviewResume />} />
						<Route path="community" element={<Community />} />
					</Route>
				</Routes>
			</Suspense>
		</div>
	);
};

export default App;
