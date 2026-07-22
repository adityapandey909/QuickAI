export const validateFile = (file, { accept, maxSize }) => {
	if (!file) {
		return "Please choose a file.";
	}

	if (!accept.includes(file.type)) {
		return `Please choose a supported ${accept.includes("application/pdf") ? "PDF" : "image"} file.`;
	}

	if (file.size > maxSize) {
		return `File must be smaller than ${Math.round(maxSize / 1024 / 1024)} MB.`;
	}

	return "";
};
