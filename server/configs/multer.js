import multer from "multer";

const storage = multer.diskStorage({});

export const upload = multer({
	storage,
	limits: { fileSize: 10 * 1024 * 1024 },
	fileFilter: (_req, file, callback) => {
		if (
			file.mimetype.startsWith("image/") ||
			file.mimetype === "application/pdf"
		) {
			callback(null, true);
		} else {
			callback(new Error("Only image files and PDF documents are supported."));
		}
	},
});
