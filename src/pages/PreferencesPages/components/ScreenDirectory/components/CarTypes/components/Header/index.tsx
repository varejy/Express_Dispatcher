import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import {
	Button,
	Icon,
	Select,
	MultiSelect,
	InputGroup,
	Row,
	theme,
} from "uikit";
import { useDebouncedCallback } from "use-debounce/lib";
import searchCarTypes from "../../../../../../../../redux/services/Preferences/CarType/searchCarType";
import { useTypedSelector } from "../../../../../../../../redux/store";
import SearchIconBorders from "../../../../../../../../components/SearchIconBorders";
import SearchTextBox from "../../../../../../../../components/SearchTextBox";

const StyledRoot = styled.div`
	padding: 20px 24px 0;
	width: 100%;
	display: flex;
	gap: 10px;
	justify-content: space-between;
	align-items: center;
`;

const StyledInputGroup = styled(InputGroup.InputGroup)`
	width: 280px !important;
`;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const CustomSelect = ({ title, value, onSelect, onUnselect, options }) => (
	<MultiSelect
		style={{ width: "200px" }}
		value={value}
		options={options}
		onUnselect={(option) => onUnselect(option?.value)}
		onSelect={(option) => {
			onSelect(option?.value);
		}}
	/>
);

export default function Header({
	handleOpenModal,
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	setFilterWithActive,
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	filterWithActive,
	filter,
	setFilter,
	onDelete,
	onEdit,
	notSelected,
	setLanguageFilter,
	languageFilter,
}) {
	const [query, setQuery] = useState("");

	const companies = useTypedSelector(
		(state) => state.ordersPageReducer.companies,
	);
	const companyWrap = useCallback(
		(company) => ({
			key: company?.id,
			value: company?.id,
			label: company?.name?.ru,
		}),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[companies],
	);

	const companiesOptions = useMemo(
		() => companies.items.map((company) => companyWrap(company)),
		[companyWrap, companies],
	);
	const taxiServiceWrap = useCallback(
		(service) => ({
			key: service?.id,
			value: service?.id,
			label: service?.settlement?.ru,
		}),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[companies],
	);
	const taxiServiceOptions = useMemo(() => {
		const getData = (data) =>
			data
				.map((item) =>
					companies.items
						.find((company) => item === company.id)
						?.taxiServices.map((service) =>
							taxiServiceWrap(service),
						),
				)
				.flat();

		return filter.companyIds[0] === -1
			? getData(companiesOptions.map((item) => item.value))
			: getData(filter.companyIds);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [filter.companyIds, companies]);

	const taxiServiceIds = filter.taxiServices;

	useEffect(() => {
		setFilter({ ...filter, taxiServices: taxiServiceIds });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [taxiServiceIds]);

	useEffect(() => {
		setFilter({
			...filter,
			allCompanies: companiesOptions.map((item) => item.value),
			allTaxiServices: taxiServiceOptions.map((item) => item.value),
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [companies, filter.companyIds]);

	const dispatch = useDispatch();

	const debounceSearch = useDebouncedCallback((value) => {
		dispatch(searchCarTypes(value));
	}, 300);

	return (
		<StyledRoot>
			<Row gaps="10px*">
				<Button.Button
					icon={
						<Icon
							id="plus"
							size={16}
							colors={[theme.colors.white]}
						/>
					}
					onClick={() => {
						handleOpenModal();
					}}
				/>
				<Button.Button
					variant="secondary"
					icon={<Icon id="pencil" size={20} />}
					disabled={!notSelected}
					onClick={() => onEdit()}
				/>
				<Button.Button
					variant="secondary"
					icon={<Icon id="trash" size={20} />}
					disabled={!notSelected}
					onClick={() => onDelete()}
				/>
			</Row>
			<Row gaps="10px*">
				<Row gaps="10px*" justify={"space-between"}>
					<CustomSelect
						title="Компания"
						options={[
							{
								key: -1,
								value: -1,
								label: "Все",
							},
							...companiesOptions,
						]}
						value={
							filter.companyIds.length ? filter.companyIds : [-1]
						}
						onUnselect={(value) => {
							const filteredData = filter.companyIds.filter(
								(v) => v !== value,
							);
							setFilter({
								...filter,
								companyIds: filteredData.length
									? filteredData
									: [-1],
							});
						}}
						onSelect={(value) => {
							if (value === -1) {
								setFilter({
									...filter,
									companyIds: [-1],
								});
							} else {
								setFilter({
									...filter,
									companyIds: [
										...filter.companyIds,
										value,
									].filter((item) => item !== -1),
								});
							}
						}}
					/>
					<CustomSelect
						title="Филиал"
						options={[
							{
								key: -1,
								value: -1,
								label: "Все",
							},
							...taxiServiceOptions,
						]}
						value={taxiServiceIds.length ? taxiServiceIds : [-1]}
						onUnselect={(value) => {
							const filteredData = taxiServiceIds.filter(
								(v) => v !== value,
							);
							setFilter({
								...filter,
								taxiServices: filteredData.length
									? filteredData
									: [-1],
							});
						}}
						onSelect={(value) => {
							if (value === -1) {
								setFilter({
									...filter,
									taxiServices: [-1],
								});
							} else {
								setFilter({
									...filter,
									taxiServices: [
										...taxiServiceIds,
										value,
									].filter((item) => item !== -1),
								});
							}
						}}
					/>
				</Row>
				<Select
					style={{ width: "65px" }}
					onSelect={(value) => setLanguageFilter(value.key)}
					value={languageFilter || "ru"}
					options={[
						{
							key: "uk",
							label: "УК",
							value: "uk",
						},
						{
							key: "ru",
							label: "РУ",
							value: "ru",
						},
						{
							key: "en",
							label: "EN",
							value: "en",
						},
					]}
				/>
				<StyledInputGroup sizes="auto 280px">
					<SearchIconBorders>
						<Icon
							id="search"
							size={16}
							colors={[theme.colors.disabled_text]}
						/>
					</SearchIconBorders>
					<SearchTextBox
						value={query}
						onChange={(value) => {
							setQuery(value);
							debounceSearch(value);
						}}
						placeholder="Искать по ключевым словам..."
					/>
				</StyledInputGroup>
				<Button.Button
					variant="secondary"
					icon={<Icon id="filters" size={20} />}
					onClick={() => {}}
				/>
			</Row>
		</StyledRoot>
	);
}
