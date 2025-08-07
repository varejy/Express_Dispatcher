/* eslint-disable no-shadow */
import React, { FC, Key, useEffect, useMemo, useRef, useState } from "react";

import { Row, useInternal } from "uikit";
import { clone, isEqual } from "lodash";
import { useDispatch } from "react-redux";
import { PolygonList } from "./components/PolygonList";
import {
	PolygonEditor,
	Controller as PolygonEditorController,
} from "./components/PolygonEditor";
import { PolygonList as PolygonListType, ReadyPolygonList } from "./type";
import index from "../../../../../../redux/services/Map/polygons/index";
import { useTypedSelector } from "../../../../../../redux/store";
import usePRPC from "../../../../../../hooks/usePRPC";
import DeleteModal from "../../../../../../components/DeleteModal";
import destroy from "../../../../../../redux/services/Map/polygons/destroy";
import save from "../../../../../../redux/services/Map/polygons/save";
import TaxiService from "../../../../../../services/TaxiService";
import useModelSubscribe from "../../../../../../hooks/useModelSubscribe";
import Company from "../../../../../../services/Company";

function savable(polygons: PolygonListType): polygons is ReadyPolygonList {
	return !polygons.find(
		(polygon) => typeof polygon.taxiServiceId === "undefined",
	);
}

const PolygonsEditor: FC = () => {
	const dispatch = useDispatch();

	const polygonEditorRef = useRef<PolygonEditorController | null>(null);

	const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
	const [selected, setSelected] = useState<Key[]>([]);
	const [editing, setEditing] = useState<boolean>(false);
	const polygons = useTypedSelector<PolygonListType>(
		(state) => state.mapReducer.polygons,
	);

	const companies = useModelSubscribe({}, Company)?.cache;

	const taxiServices = useModelSubscribe({}, TaxiService)?.cache;

	const processedTCompanies = useMemo(() => companies ?? [], [companies]);

	const processedTaxiServices = useMemo(
		() => taxiServices ?? [],
		[taxiServices],
	);

	const [internalPolygons, setInternalPolygons] =
		useInternal<PolygonListType>(polygons);

	const processedPolygons = useMemo(
		() =>
			clone(internalPolygons).sort(
				(polygon1, polygon2) => polygon2.position - polygon1.position,
			),
		[internalPolygons],
	);

	const prpc = usePRPC();

	useEffect(() => {
		dispatch(index());
	}, [dispatch, prpc]);

	return (
		<>
			{showDeleteModal && (
				<DeleteModal
					onCancel={() => setShowDeleteModal(false)}
					onConfirm={() => {
						dispatch(destroy(selected));

						setSelected([]);
						setEditing(false);
						setShowDeleteModal(false);
					}}
				/>
			)}
			<Row maxedWidth maxedHeight sizes="240px! 1fr" gaps="1px">
				<PolygonList
					value={processedPolygons}
					selected={selected}
					editing={editing}
					onChange={setInternalPolygons}
					onChangeSelected={(selected) => {
						setSelected(selected);

						polygonEditorRef.current?.focus(selected);
					}}
					onChangeEditing={setEditing}
					onAdd={() => {
						polygonEditorRef.current?.createPolygon();
					}}
				/>
				<PolygonEditor
					ref={polygonEditorRef}
					value={processedPolygons}
					selected={selected}
					editing={editing}
					companies={processedTCompanies}
					taxiServices={processedTaxiServices}
					hasChanges={!isEqual(polygons, internalPolygons)}
					onChange={setInternalPolygons}
					onChangeSelected={setSelected}
					onChangeEditing={setEditing}
					onCancel={() => {
						setInternalPolygons(clone(polygons));

						setSelected([]);
						setEditing(false);
					}}
					onDelete={() => {
						setShowDeleteModal(true);
					}}
					onSave={() => {
						if (!savable(internalPolygons)) return;

						dispatch(save(internalPolygons));

						setSelected([]);
						setEditing(false);
					}}
				/>
			</Row>
		</>
	);
};

export default PolygonsEditor;
