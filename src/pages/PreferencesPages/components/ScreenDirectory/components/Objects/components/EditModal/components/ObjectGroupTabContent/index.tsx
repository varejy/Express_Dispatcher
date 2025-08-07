import React, {
	Dispatch,
	RefAttributes,
	useCallback,
	useMemo,
	useRef,
} from "react";
import { react, useInternal, useRefWithSetter } from "uikit";
import { clone } from "lodash";
import EditModal from "../..";
import InternalController from "./Controller";
import ObjectGroupContent from "../ObjectGroupContent";
import ObjectGroupFooter from "../ObjectGroupFooter";
import Root from "./components/Root";
import Map from "../../../../../../../../../../redux/services/Map";
import LocalObject from "../../../../../../../../../../redux/services/Map/LocalObject";
import { limit } from "../../../../../../../../../../utils/array";

const ObjectGroupTabContent = react.withController<
	ObjectGroupTabContent.PropsBase,
	ObjectGroupTabContent.Controller
>(
	({
		controller,

		value,
		language,

		onChange,

		onCancel,
		onSave,
	}) => {
		const [objectGroupContentRef, objectGroupContentRefSetter] =
			useRefWithSetter<ObjectGroupContent.Controller | null>(null);
		const autoResolvesRef = useRef<(boolean | undefined)[]>([]);

		limit(
			autoResolvesRef.current,
			value.localObjects?.length ?? 0,
			() => true,
		);

		const autoResolves = autoResolvesRef.current;

		const defaultValue = useMemo(() => ({}), []);

		const [internalValue] = useInternal(value ?? defaultValue);

		const objectGroupContentOnChange = useCallback(
			(contentValue: ObjectGroupContent.Value) => {
				const newAutoResolves = clone(autoResolvesRef.current);

				autoResolvesRef.current = newAutoResolves;

				onChange({
					...internalValue,

					taxiServiceId: contentValue.taxiServiceId,
					fields: {
						en: {
							...internalValue.fields?.en,

							title: contentValue.name?.en,
						},
						ru: {
							...internalValue.fields?.ru,

							title: contentValue.name?.ru,
						},
						uk: {
							...internalValue.fields?.uk,

							title: contentValue.name?.uk,
						},
					},
					vertices: contentValue.vertices?.map(([lat, lng]) => ({
						lat,
						lng,
					})),
					localObjects: contentValue.localObjects?.map<
						Partial<LocalObject>
					>((localObject, index) => {
						newAutoResolves[index] =
							localObject.autoResolve ?? false;

						return {
							point: localObject.coordinates,
							fields: {
								en: {
									title: localObject.name?.en,

									...localObject.address,
								},
								ru: {
									title: localObject.name?.ru,

									...localObject.address,
								},
								uk: {
									title: localObject.name?.uk,

									...localObject.address,
								},
							},
						};
					}),
				});
			},
			[onChange, internalValue],
		);

		const objectGroupContentOnDeletePoint = useCallback((index: number) => {
			const newAutoResolves = clone(autoResolvesRef.current);

			newAutoResolves.splice(index);

			autoResolvesRef.current = newAutoResolves;
		}, []);

		const objectFooterOnChange = useCallback(
			(footerValue: ObjectGroupFooter.Value) =>
				onChange({
					...internalValue,
					status: footerValue.active,
					visibility: footerValue.visible,
					isStreet: footerValue.type === "street",
				}),
			[onChange, internalValue],
		);

		const objectGroupContentValue = useMemo<ObjectGroupContent.Value>(
			() => ({
				id: (internalValue as any).id,
				taxiServiceId: internalValue.taxiServiceId,
				name: {
					en: internalValue.fields?.en.title,
					ru: internalValue.fields?.ru.title,
					uk: internalValue.fields?.uk.title,
				},
				center: internalValue.center,
				vertices: internalValue.vertices?.map(({ lat, lng }) => [
					lat,
					lng,
				]),
				localObjects: internalValue.localObjects?.map(
					(localObject, index) => {
						// eslint-disable-next-line @typescript-eslint/no-unused-vars
						const { title, ...address } =
							localObject.fields?.en ?? {};

						return {
							coordinates: localObject.point,
							address,
							name: {
								en: localObject.fields?.en.title,
								ru: localObject.fields?.ru.title,
								uk: localObject.fields?.uk.title,
							},
							autoResolve: autoResolves[index] ?? true,
						};
					},
				),
			}),
			[internalValue, autoResolves],
		);

		const objectFooterValue = useMemo<ObjectGroupFooter.Value>(
			() => ({
				active: value.status,
				visible: value.visibility,
				type: value.isStreet ? "street" : "object",
			}),
			[value.isStreet, value.status, value.visibility],
		);

		controller.setContext({ objectGroupContentRef });

		return useMemo(
			() => (
				<Root sizes="1fr auto!" maxedWidth maxedHeight>
					<ObjectGroupContent
						ref={objectGroupContentRefSetter}
						value={objectGroupContentValue}
						language={language}
						onChange={objectGroupContentOnChange}
						onDeletePoint={objectGroupContentOnDeletePoint}
					/>
					<ObjectGroupFooter
						value={objectFooterValue}
						onChange={objectFooterOnChange}
						onCancel={onCancel}
						onSave={onSave}
					/>
				</Root>
			),
			[
				objectGroupContentRefSetter,
				objectGroupContentValue,
				language,
				objectGroupContentOnChange,
				objectGroupContentOnDeletePoint,
				objectFooterValue,
				objectFooterOnChange,
				onCancel,
				onSave,
			],
		);
	},
	InternalController,
);

declare namespace ObjectGroupTabContent {
	type Value = EditModal.LocalObjectGroupValue;

	interface PropsBase {
		value: Value;

		language: Map.Language;

		onChange: Dispatch<Value>;

		onCancel: () => void;
		onSave: () => void;
	}

	interface InternalProps extends PropsBase {
		controller: Controller;
	}

	type Props = PropsBase & RefAttributes<Controller | null>;

	type Controller = InternalController;
}

export default ObjectGroupTabContent;
