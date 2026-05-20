import { useCallback, useRef, useState } from "react";
import { setBrowserVideo } from "@/browserVideoStore";

const ACCEPTED = ["video/mp4", "video/webm", "video/quicktime", "video/x-matroska", "video/avi"];
const ACCEPT_EXT = ".mp4,.webm,.mov,.mkv,.avi";

interface BrowserHomeProps {
	onVideoReady: () => void;
	onTryDemo: () => void;
}

export function BrowserHome({ onVideoReady, onTryDemo }: BrowserHomeProps) {
	const [dragging, setDragging] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	const handleFile = useCallback(
		(file: File) => {
			if (!ACCEPTED.includes(file.type) && !ACCEPT_EXT.split(",").some((ext) => file.name.toLowerCase().endsWith(ext))) {
				setError("Unsupported file type. Please upload an MP4, WebM, MOV, MKV, or AVI.");
				return;
			}
			setError(null);
			setBrowserVideo(file);
			onVideoReady();
		},
		[onVideoReady],
	);

	const onDrop = useCallback(
		(e: React.DragEvent) => {
			e.preventDefault();
			setDragging(false);
			const file = e.dataTransfer.files[0];
			if (file) handleFile(file);
		},
		[handleFile],
	);

	const onDragOver = useCallback((e: React.DragEvent) => {
		e.preventDefault();
		setDragging(true);
	}, []);

	const onDragLeave = useCallback(() => setDragging(false), []);

	const onInputChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			const file = e.target.files?.[0];
			if (file) handleFile(file);
		},
		[handleFile],
	);

	return (
		<div className="flex h-full w-full flex-col items-center justify-center bg-editor-bg text-foreground overflow-hidden">
			<div className="flex w-full max-w-2xl flex-col items-center gap-10 px-6">
				{/* Logo + brand */}
				<div className="flex flex-col items-center gap-4">
					<img
						src="/app-icons/recordly-128.png"
						alt="Recordly"
						className="h-20 w-20 rounded-2xl shadow-2xl shadow-black/50"
					/>
					<div className="text-center">
						<h1 className="text-4xl font-bold tracking-tight">Recordly</h1>
						<p className="mt-2 text-base text-foreground/60">
							Screen recording editor — auto-zoom, cursor effects, styled backgrounds &amp; more
						</p>
					</div>
				</div>

				{/* Drop zone */}
				<div
					role="button"
					tabIndex={0}
					aria-label="Upload a video file"
					onClick={() => inputRef.current?.click()}
					onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
					onDrop={onDrop}
					onDragOver={onDragOver}
					onDragLeave={onDragLeave}
					className={[
						"relative flex w-full cursor-pointer flex-col items-center justify-center gap-5 rounded-2xl border-2 border-dashed px-8 py-14 transition-all duration-200 select-none",
						dragging
							? "border-blue-500 bg-blue-500/10 scale-[1.02]"
							: "border-foreground/20 bg-foreground/5 hover:border-foreground/40 hover:bg-foreground/8",
					].join(" ")}
				>
					<div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/15 text-blue-400">
						<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
							<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
							<polyline points="17 8 12 3 7 8" />
							<line x1="12" y1="3" x2="12" y2="15" />
						</svg>
					</div>

					<div className="text-center">
						<p className="text-lg font-semibold">
							{dragging ? "Drop to open" : "Drop your video here"}
						</p>
						<p className="mt-1 text-sm text-foreground/50">
							or click to browse &nbsp;·&nbsp; MP4, WebM, MOV, MKV, AVI
						</p>
					</div>

					<button
						type="button"
						onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
						className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 active:scale-95 transition-all duration-150"
					>
						Choose File
					</button>
				</div>

				{error && (
					<p className="text-sm text-red-400">{error}</p>
				)}

				{/* Try demo */}
				<p className="text-sm text-foreground/40">
					No video?{" "}
					<button
						type="button"
						onClick={onTryDemo}
						className="text-foreground/70 underline underline-offset-2 hover:text-foreground transition-colors"
					>
						Try the demo clip
					</button>
				</p>
			</div>

			<input
				ref={inputRef}
				type="file"
				accept={ACCEPT_EXT}
				className="sr-only"
				onChange={onInputChange}
				aria-hidden="true"
			/>
		</div>
	);
}
