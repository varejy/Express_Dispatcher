import React, { Dispatch, Key, useMemo, useRef } from "react";
import { Map as LeafletMap } from "leaflet";
import {
	Column,
	EditableLabel,
	Map as UikitMap,
	Overlayer,
	react,
	useRender,
} from "uikit";
import { clone } from "lodash";
import { Header, Props as HeaderProps } from "./components/Header";
import { Map } from "./components/Map";
import { Footer } from "./components/Footer";
import { Polygon, PolygonList } from "../../type";
import { useTypedSelector } from "../../../../../../../../redux/store";
import Controller from "./Controller";

export { default as Controller } from "./Controller";

export interface Props extends Pick<HeaderProps, "companies" | "taxiServices"> {
	value: PolygonList;
	selected: Key[];
	editing: boolean;
	hasChanges: boolean;

	onChange: Dispatch<PolygonList>;
	onChangeSelected: Dispatch<Key[]>;
	onChangeEditing: Dispatch<boolean>;

	onCancel: () => void;
	onDelete: () => void;
	onSave: () => void;
}

export const PolygonEditor = react.withController<Props, Controller>(
	({
		controller,

		value,
		selected,
		editing,
		hasChanges,

		companies,
		taxiServices,

		onChange,
		onChangeSelected,
		onChangeEditing,

		onCancel,
		onDelete,
		onSave,
	}) => {
		const render = useRender();

		const mapRef = useRef<LeafletMap | null>(null);
		const mapPolygonEditorRef =
			useRef<UikitMap.PolygonEditor.Controller | null>(null);
		const headerRef = useRef<EditableLabel.Controller | null>(null);

		const selectedItems = useMemo<Polygon[]>(
			() => value.filter((polygon) => selected.includes(polygon.id)),
			[value, selected],
		);
		const editingItem = useMemo<Polygon | undefined>(
			() =>
				selectedItems.length === 1 && editing
					? selectedItems[0]
					: undefined,
			[selectedItems, editing],
		);
		const editingItemIndex = useMemo<number>(
			() => (editingItem ? value.indexOf(editingItem) : -1),
			[value, editingItem],
		);

		const { mapLanguage } = useTypedSelector((state) => state.settings.map);

		controller.setContext({
			map: mapRef.current,
			mapPolygonEditor: mapPolygonEditorRef.current,
			header: headerRef.current,
			value,

			companies,
			taxiServices,

			onChange,
		});

		return (
			<Column sizes="1fr auto">
				<Overlayer
					overlay={
						<Header
							ref={headerRef}
							name={editingItem?.name}
							taxiServiceId={editingItem?.taxiServiceId}
							hidden={selectedItems.length === 0}
							companies={companies}
							taxiServices={taxiServices}
							onChangeName={(name) => {
								const newValue = clone(value);

								newValue[editingItemIndex] = clone(
									newValue[editingItemIndex],
								);

								newValue[editingItemIndex].name = name;

								onChange(newValue);
							}}
							onChangeTaxiServiceId={(taxiServiceId) => {
								const newValue = clone(value);

								newValue[editingItemIndex] = clone(
									newValue[editingItemIndex],
								);

								newValue[editingItemIndex].taxiServiceId =
									taxiServiceId;

								onChange(newValue);
							}}
							onDelete={onDelete}
						/>
					}
				>
					<Map
						ref={(map) => {
							mapRef.current = map;

							render();
						}}
						language={mapLanguage}
						center={[50.455002, 30.511284]}
						zoom={11}
						maxZoom={19}
					>
						<Map.PolygonEditor
							ref={mapPolygonEditorRef}
							value={value}
							selected={editingItem?.id}
							editing={editing}
							onChange={(newValue) => {
								const processedValue: PolygonList =
									newValue.map((polygon, index) => ({
										...polygon,
										taxiServiceId:
											value[index].taxiServiceId,
										position: value[index].position,
										status: value[index].status,
									}));

								onChange(processedValue);
							}}
							onChangeSelected={(id) => {
								onChangeSelected?.(id ? [id] : []);
							}}
							onChangeEditing={(event) => {
								onChangeEditing?.(event);
							}}
						/>
					</Map>
				</Overlayer>
				{editingItem || hasChanges ? (
					<Footer
						active={editingItem ? editingItem.status : undefined}
						hasChanges={hasChanges}
						onChangeActive={(active) => {
							const newValue = clone(value);

							newValue[editingItemIndex] = clone(
								newValue[editingItemIndex],
							);
							newValue[editingItemIndex].status = active;

							onChange(newValue);
						}}
						onCancel={onCancel}
						onSave={onSave}
					/>
				) : (
					<div />
				)}
			</Column>
		);
	},
	Controller,
);
