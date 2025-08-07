/* eslint-disable no-shadow */
import { useCallback, useEffect, useRef, useState } from "react";
import { NotUndefined, sha1 } from "object-hash";
// eslint-disable-next-line import/no-unresolved
import { ModelEventMeta } from "@node-elion/utils/dist/types/modelEvent";
import { isEqual } from "lodash";
import { useDebounce } from "uikit";
import useObjectEditor from "./useObjectEditor";

interface ServiceSubscribeOnUpdateData<Model> {
	models: Model[];
	metadataState: ModelEventMeta;
}

interface Data<Model> extends ServiceSubscribeOnUpdateData<Model> {
	loading: boolean;
}

type OnUpdate<Model> = (
	data: ServiceSubscribeOnUpdateData<Model>,
) => void | Promise<void>;

interface Subscription<Options> {
	unsubscribe(): Promise<void>;
	update(options: Options): Promise<void>;
}

interface Service<Options, Model> {
	subscribe(
		options: Options,
		onUpdate: OnUpdate<Model>,
	): Promise<Subscription<Options> | null>;
}

interface Options {
	debounce?: number;
}

export default function useModelSubscribe<
	SubscribeOptions extends NotUndefined,
	Model,
>(
	subscribeOptions: SubscribeOptions,
	Service: Service<SubscribeOptions, Model>,
	options: Options = { debounce: 300 },
): Data<Model> {
	const subscriptionRef = useRef<Subscription<SubscribeOptions> | null>(null);
	const ServiceRef = useRef<Service<SubscribeOptions, Model> | null>(null);
	const subscribeOptionsRef = useRef<SubscribeOptions | null>(null);
	const currentSubscribePromiseRef =
		useRef<Promise<Subscription<SubscribeOptions> | null>>();
	const [data, setData] = useState<Data<Model>>({
		loading: false,
		models: [],
		metadataState: {},
	});

	const dataEditor = useObjectEditor(data, setData);

	const subscribeOptionsHash = sha1(subscribeOptions);

	const update = useCallback(async () => {
		if (ServiceRef.current !== Service) {
			ServiceRef.current = Service;
			subscribeOptionsRef.current = subscribeOptions;

			const subscription = subscriptionRef.current;
			subscriptionRef.current = null;

			if (subscription) subscription.unsubscribe();

			const subscribePromise = Service.subscribe(
				subscribeOptions,
				(newData) => {
					setData((data) => ({ ...data, ...newData }));
				},
			);

			currentSubscribePromiseRef.current = subscribePromise;

			const newSubscription = await subscribePromise;

			if (currentSubscribePromiseRef.current === subscribePromise)
				subscriptionRef.current = newSubscription;
			else newSubscription?.unsubscribe();
		} else if (!isEqual(subscribeOptionsRef.current, subscribeOptions)) {
			subscribeOptionsRef.current = subscribeOptions;

			const subscription = subscriptionRef.current;

			dataEditor.set("loading", true);

			await subscription?.update(subscribeOptions);

			dataEditor.set("loading", false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [Service, subscribeOptionsHash]);

	const debouncedUpdate = useDebounce(update, options.debounce);

	useEffect(() => {
		debouncedUpdate();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [Service, subscribeOptionsHash]);

	useEffect(
		() => () => {
			(async () => {
				(await currentSubscribePromiseRef.current)?.unsubscribe();
			})();
		},
		[],
	);

	return data;
}
