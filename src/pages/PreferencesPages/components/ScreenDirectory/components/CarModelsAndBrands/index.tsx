import { isArray } from "lodash";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Column, Row, ToggleButton, theme } from "uikit";
import styled from "styled-components";
import DeleteModal from "../../../../../../components/DeleteModal";
import createCar from "../../../../../../redux/services/Preferences/CarsModels/createCarModel";
import deleteCarModel from "../../../../../../redux/services/Preferences/CarsModels/deleteCarModel";
import getBodyTypes from "../../../../../../redux/services/Preferences/CarsModels/getBodyTypes";
import { useTypedDispatch } from "../../../../../../redux/store";
import Content from "./components/Content";
import Header from "./components/Header";
import CarModal from "./components/Modal";
import carReducer from "../../../../../../redux/reducers/Preferences/cars.reducer";
import getCarBrands from "../../../../../../redux/services/Preferences/CarsModels/getCarBrands";
import updateCarBrand from "../../../../../../redux/services/Preferences/CarsModels/updateCarBrand";
import useModelSubscribe from "../../../../../../hooks/useModelSubscribe2";
import CarModel from "../../../../../../services/CarModel";
import CarBrand from "../../../../../../services/CarBrand";
import updateCarModel from "../../../../../../redux/services/Preferences/CarsModels/updateCarModel";
import useScrollLoader from "../../../../../../hooks/useScrollLoader";

const StyledBrandHeader = styled.b`
	z-index: 1;
	width: 100%;
	height: 43px;

	display: flex;
	align-items: center;
	padding-inline: 20px;

	color: ${theme.colors.primary};
	background-color: white;
	box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.08);
`;

interface StyledBrandProps {
	active?: boolean;
}

const StyledBrand = styled.div<StyledBrandProps>`
	width: 100%;
	height: 43px;
	gap: 10px;

	display: flex;
	align-items: center;
	padding-inline: 20px;

	cursor: pointer;
	/* color: ${({ active }) => (active ? "white" : "inherit")}; */
	background-color: ${({ active }) =>
		active ? theme.colors.button_secondary : "white"};

	&:hover {
		background-color: ${({ active }) =>
			active
				? theme.colors.button_secondary_hover
				: theme.colors.button_secondary};
	}
`;

const chunkSize = 50;

export default function Cars() {
	const dispatch = useTypedDispatch();

	const [sort, setSort] = useState<Content.SortMethod>({
		column: "name",
	});
	const [filter, setFilter] = useState<Header.Value>({
		query: "",
		native: "all",
		activity: "all",
	});

	const [carBrandLimit, setCarBrandLimit] = useState(chunkSize);
	const carBrandSubscribeOptions = useMemo<CarBrand.SubscribeOptions>(
		() => ({
			order: { name: "ASC" },

			limit: carBrandLimit,
			query: filter.query,
			active:
				filter.activity === "all"
					? undefined
					: filter.activity === "active",
			native:
				filter.native === "all"
					? undefined
					: filter.native === "native",
		}),
		[carBrandLimit, filter.activity, filter.native, filter.query],
	);

	const brandSubscription = useModelSubscribe(
		carBrandSubscribeOptions,
		CarBrand,
		{
			debounce: 300,
		},
	);
	const brands = useMemo(
		() =>
			brandSubscription.models.sort((a, b) =>
				a.name.localeCompare(b.name),
			),
		[brandSubscription.models],
	);

	const loadMoreBrands = useCallback(() => {
		if (brands.length === carBrandLimit)
			setCarBrandLimit((prev) => prev + chunkSize);
	}, [brands.length, carBrandLimit]);

	useEffect(() => {
		// on filter change

		setCarModelLimit(chunkSize);
	}, [carBrandSubscribeOptions]);

	useEffect(() => {
		// on result change
	}, [brands]);

	const lastBrandRef = useScrollLoader(loadMoreBrands);

	const [selected, setSelected] = useState<number[]>([]);
	const [selectedBrandId, setSelectedBrandId] = useState<number | null>(null);
	const selectedBrand = useMemo(
		() => brands.find((b) => b.id === selectedBrandId),
		[brands, selectedBrandId],
	);

	const [carModelLimit, setCarModelLimit] = useState(chunkSize);
	const carModelSubscribeOptions = useMemo<CarModel.SubscribeOptions>(
		() => ({
			order: {
				[sort.column]: sort.type === "asc" ? "ASC" : "DESC",
			},
			limit: carModelLimit,

			query: filter.query,
			active:
				filter.activity === "all"
					? undefined
					: filter.activity === "active",
			native:
				filter.native === "all"
					? undefined
					: filter.native === "native",
			brandIds: selectedBrandId == null ? [] : [selectedBrandId],
		}),
		[
			carModelLimit,
			selectedBrandId,
			filter.activity,
			filter.native,
			filter.query,
			sort.column,
			sort.type,
		],
	);

	const carSubscription = useModelSubscribe(
		carModelSubscribeOptions,
		CarModel,
		{
			debounce: 300,
		},
	);
	const cars = useMemo(
		() => carSubscription.models,
		[carSubscription.models],
	);

	const loadMoreModels = useCallback(() => {
		if (cars.length === carModelLimit)
			setCarModelLimit((prev) => prev + chunkSize);
	}, [carModelLimit, cars.length]);

	useEffect(() => {
		setCarModelLimit(chunkSize);
	}, [carModelSubscribeOptions]);

	const [showModal, setShowModal] = useState(false);
	const [editingCar, setEditingCar] = useState<CarModel.Model | undefined>(
		undefined,
	);
	const [carsToDelete, setCarsToDelete] = useState<number[] | null>(null);

	useEffect(() => {
		dispatch(getCarBrands());
		dispatch(getBodyTypes());
	}, [dispatch]);

	const toggleActiveBrand = useCallback(
		(active: boolean) => {
			if (!selectedBrand) return;

			/// //////////////////////////////////////////////////////////////////////////////////////
			console.log("toggleActiveBrand", {
				id: selectedBrand.id,
				active,
			});
			/// //////////////////////////////////////////////////////////////////////////////////////

			const promise = dispatch(
				updateCarBrand({
					id: selectedBrand.id,
					active,
				}),
			) as unknown as Promise<CarBrand.Model>;

			promise.then((newBrand) => {
				dispatch(carReducer.actions.updateBrands([newBrand]));
			});
		},
		[dispatch, selectedBrand],
	);

	const toggleModel = useCallback(
		(id: number, active: boolean) => {
			/// //////////////////////////////////////////////////////////////////////////////////////
			console.log("toggleModel", {
				id,
				active,
			});
			/// //////////////////////////////////////////////////////////////////////////////////////

			const promise = dispatch(
				updateCarModel({
					id,
					active,
				}),
			) as unknown as Promise<CarModel.Model>;

			promise.then((newCar) => {
				if (cars.every((car) => !car.active || car.id === newCar.id))
					toggleActiveBrand(newCar.active);
			});
		},
		[cars, dispatch, toggleActiveBrand],
	);

	return (
		<Column
			sizes="auto! 1fr"
			maxedWidth
			maxedHeight
			style={{ overflow: "hidden" }}
		>
			<Header
				value={filter}
				onChange={setFilter}
				onEdit={() => {
					const id = selected[selected.length - 1];
					const car = cars.find((item) => item.id === id);

					setEditingCar(car);
				}}
				onDelete={() => setCarsToDelete(selected)}
				notSelected={selected.length !== 0}
				handleOpenModal={() => setShowModal(true)}
			/>

			<Row sizes="300px! 1fr" style={{ overflow: "hidden" }}>
				<Column sizes="auto! 1fr">
					<StyledBrandHeader>Марки</StyledBrandHeader>

					<Column
						gaps="1px*"
						sizes="auto!*"
						style={{
							marginTop: "1px",
							backgroundColor: `#F2F2F5`,
							overflow: "hidden scroll",
						}}
					>
						{brands.map((brand, index) => (
							<StyledBrand
								ref={
									index === brands.length - 1
										? lastBrandRef
										: null
								}
								key={brand.id}
								active={brand.id === selectedBrand?.id}
								onClick={() => setSelectedBrandId(brand.id)}
							>
								<div onClick={(e) => e.stopPropagation()}>
									<ToggleButton.ToggleButton
										value={brand.active}
										onChange={(active) => {
											const updatedBrand = {
												id: brand.id,
												active,
											};

											/// //////////////////////////////////////////////////////////////////////////////////////
											console.log(
												"toggle any brand:",
												updatedBrand,
											);
											/// //////////////////////////////////////////////////////////////////////////////////////

											dispatch(
												updateCarBrand(updatedBrand),
											);
										}}
									/>
								</div>

								{brand.name}
							</StyledBrand>
						))}
					</Column>
				</Column>

				<Content
					disabled={!selectedBrand?.active}
					cars={(selectedBrandId != null && cars) || []}
					selected={selected}
					onChangeSelected={setSelected}
					sort={sort}
					onSortChange={setSort}
					loading={false}
					loadMore={loadMoreModels}
					toggleModel={toggleModel}
					onEdit={(value) => setShowModal(value)}
					// onDelete={(id) => setCarsToDelete(id)}
				/>
			</Row>

			{showModal && (
				<CarModal
					car={editingCar}
					onCancel={() => setShowModal(false)}
					onSave={(values) => {
						if (values.id) {
							dispatch(
								updateCarModel(
									values as Required<
										Pick<typeof values, "id">
									> &
										Omit<typeof values, "id">,
								),
							);
						} else {
							dispatch(createCar(values));
						}

						setShowModal(false);
					}}
				/>
			)}

			{carsToDelete && (
				<DeleteModal
					label="Вы точно хотите удалить выбранные машины?"
					onCancel={() => setCarsToDelete(null)}
					onConfirm={() => {
						if (isArray(carsToDelete)) {
							carsToDelete.forEach((item) => {
								dispatch(deleteCarModel(item));
							});
						} else {
							dispatch(deleteCarModel(carsToDelete));
						}

						setSelected([]);
						setCarsToDelete(null);
					}}
				/>
			)}
		</Column>
	);
}
