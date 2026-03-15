import { createFileRoute } from "@tanstack/react-router";

import { type ChangeEvent, useRef, useState } from "react";
import { Slider } from "#/components/ui/slider";
import { URLS_RADIO } from "#/constants/urls";
export const Route = createFileRoute("/")({ component: App });

function App() {
	const [radioUrlState, setRadioUrlState] = useState(URLS_RADIO[0].url);
	const audioRef = useRef(null as HTMLAudioElement | null);

	const play = () => {
		audioRef?.current?.play();
	};

	const pause = () => {
		audioRef?.current?.pause();
	};

	const changeVolume = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
		if (audioRef?.current) {
			audioRef.current.volume = parseFloat(e.target.value);
		}
	};

	return (
		<div className="flex justify-center items-center w-full h-screen">
			<main className="w-180 h-106.25">
				<div className="bg-gray-900/30 backdrop-blur-md border border-white/30 rounded-xl p-6">
					<h1>Lofi Player</h1>

					<audio
						ref={audioRef}
						src={radioUrlState} //autoPlay
					/>

					<div className="mx-auto flex w-full max-w-xs items-center justify-center gap-6">
						<Slider
							defaultValue={[50]}
							max={100}
							step={1}
							orientation="vertical"
							className="h-40"
						/>
						<Slider
							defaultValue={[25]}
							max={100}
							step={1}
							orientation="vertical"
							className="h-40"
						/>
					</div>

					<button type="button" onClick={play}>
						Play
					</button>
					<button type="button" onClick={pause}>
						Pause
					</button>

					<div>
						{URLS_RADIO.map((url) => {
							return (
								<div key={url.name}>
									<button
										onClick={() => setRadioUrlState(url.url)}
										className="cursor-pointer"
										type="button"
									>
										{url.name}
									</button>
								</div>
							);
						})}
					</div>
				</div>
			</main>
		</div>
	);
}
