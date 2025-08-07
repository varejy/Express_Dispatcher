import { useCallback, useRef } from "react";

export default function useScrollLoader(loadMore: () => void) {
	const observer = useRef<IntersectionObserver | null>(null);

	return useCallback(
		(ref: HTMLDivElement | null) => {
			if (observer.current) observer.current.disconnect();

			if (ref) {
				observer.current = new IntersectionObserver((entries) => {
					if (entries[0]?.isIntersecting) loadMore();
				});

				observer.current.observe(ref);
			}
		},
		[loadMore],
	);
}
