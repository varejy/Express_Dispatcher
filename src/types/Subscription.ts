import {
	ModelEventMeta,
	// eslint-disable-next-line import/no-unresolved
} from "@node-elion/utils/dist/types/modelEvent";

interface Subscription<Options> {
	unsubscribe(): Promise<void>;
	update(options: Options): Promise<void>;
}

declare namespace Subscription {
	interface ServiceSubscribeOnUpdateData<Model> {
		models: Model[];
		metadataState: ModelEventMeta;
	}

	type OnUpdate<Model> = (
		data: ServiceSubscribeOnUpdateData<Model>,
	) => void | Promise<void>;
}

export default Subscription;
