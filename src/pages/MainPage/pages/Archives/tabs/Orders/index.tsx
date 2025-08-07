/* eslint-disable no-shadow */
import React, {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import {
	Button,
	Column,
	DateAndTimePicker,
	Flex,
	Icon,
	Row,
	TextBox,
} from "uikit";
import { useTranslation } from "react-i18next";
import _ from "lodash";
import Header from "../../../../../../components/BasicPageLayout/Header";
import ArchiveTable from "./Table";
import {
	useTypedDispatch,
	useTypedSelector,
} from "../../../../../../redux/store";
import CompaniesAndTaxiServicesFilter from "../../../../../../components/CompaniesAndTaxiServicesFilter";
import {
	GetArchiveOrderOptions,
	getArchiveOrders,
} from "../../../../../../redux/services/Order/getArchiveOrders";
import getCompanies from "../../../../../../redux/services/Company/getCompanies";
import useModelSubscribe from "../../../../../../hooks/useModelSubscribe";
import TaxiService from "../../../../../../services/TaxiService";
import useDebouncedValue from "../../../../../../hooks/useDebouncedValue";
import { revertOrder } from "../../../../../../redux/services/Order/revertOrder";
import archiveOrders from "../../../../../../redux/reducers/Archives/Orders";
import { DateRangeLiteral } from "../../../../../../types/DataRange";
import useDatePickerLocale from "../../../../../../hooks/useDatePickerLocale";

const TABLE_ROW_HEIGHT = 32;
const TABLE_HEADER_HEIGHT = 26;

const Orders = () => {
	const { t } = useTranslation();
	const dispatch = useTypedDispatch();
	const mapLang = useTypedSelector((state) => state.mapReducer.mapLang);
	const locale = useDatePickerLocale();
	const taxiServices = useModelSubscribe({}, TaxiService)?.cache;
	const login = useTypedSelector((state) => state.account.user?.login);
	const {
		activeOrderId,
		orders,
		dateRange: appliedDateRange,
		filter: {
			dateFrom: from,
			dateTo: to,
			searchQuery,
			companyFilter,
			taxiServiceFilter,
		},
	} = useTypedSelector((state) => state.archiveOrders);

	const tableRef = useRef<any>(null);
	const tableContainer = useRef<any>(null);
	const [visibleOrders, setVisibleOrders] = useState(30);

	useEffect(() => {
		if (tableContainer && tableContainer.current) {
			const { height } = tableContainer.current.getBoundingClientRect();
			setVisibleOrders(Math.ceil((height / TABLE_ROW_HEIGHT) * 2));
		}
	}, [tableContainer]);

	const taxiServiceIds = useMemo(
		() =>
			// eslint-disable-next-line no-nested-ternary
			taxiServiceFilter[0] !== "all"
				? (taxiServiceFilter as number[])
				: companyFilter[0] !== "all"
				? taxiServices
						?.filter((taxiService) =>
							(companyFilter as Array<number>).includes(
								taxiService.company.id,
							),
						)
						.map((taxiService) => taxiService.id)
				: undefined,
		[companyFilter, taxiServiceFilter, taxiServices],
	);

	const dateFrom = useMemo(() => new Date(from), [from]);
	const dateTo = useMemo(() => new Date(to), [to]);
	const dateRange = useMemo<DateRangeLiteral>(
		() => ({
			from,
			to,
		}),
		[from, to],
	);

	const dateRangeHasNoChanges = useMemo(
		() => _.isEqual(dateRange, appliedDateRange),
		[appliedDateRange, dateRange],
	);

	const applyDateRange = useCallback(() => {
		dispatch(archiveOrders.actions.setDateRange(dateRange));
	}, [dateRange, dispatch]);

	const debouncedSearchQuery = useDebouncedValue(searchQuery, 500);

	const refresh = useCallback(() => {
		if (taxiServices && taxiServices?.length !== 0) {
			const params: GetArchiveOrderOptions = {
				query: debouncedSearchQuery,
				sortType: "DESC",
				limit: visibleOrders,
				taxiServiceIds,
				dateRange: appliedDateRange,
			};

			console.log("Getting Archive Orders:", params);
			dispatch(getArchiveOrders(params));
		}
	}, [
		appliedDateRange,
		debouncedSearchQuery,
		dispatch,
		taxiServiceIds,
		taxiServices,
		visibleOrders,
	]);

	const throttledRefresh = useMemo(() => _.throttle(refresh, 500), [refresh]);

	useEffect(() => {
		// throttledRefresh();
		dispatch(getCompanies());
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const justMounted = useRef(true);
	useEffect(() => {
		if (justMounted.current) {
			justMounted.current = false;
			if (orders.length !== 0) return;
		}

		throttledRefresh();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [throttledRefresh]);

	const unarchiveActiveOrder = useCallback(() => {
		if (activeOrderId == null || login == null) return;

		dispatch(
			revertOrder({
				id: activeOrderId,
				executorLogin: login,
			}),
		);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeOrderId, login]);

	const leftPart = (
		<Row gaps="5px*" align="center">
			{/* Редактировать */}
			<Button.Button
				variant="secondary"
				icon={<Icon id="pencil" size={20} />}
			/>

			{/* Вернуть заказ из архива */}
			<Button.Button
				variant="secondary"
				icon={<Icon id="return-back" size={20} />}
				onClick={unarchiveActiveOrder}
			/>

			{/* Кнопка обновить */}
			<Button.Button
				variant="secondary"
				icon={<Icon id="refresh" size={20} />}
				onClick={throttledRefresh}
			/>
		</Row>
	);

	const rightPart = (
		<Row gaps="25px*" justify="end" align="center" style={{ flexGrow: 1 }}>
			<Row maxedWidth gaps="5px*" justify="end" align="center">
				{t(`from`, { context: "capitalized" })}
				<DateAndTimePicker
					value={dateFrom}
					onChange={(newValue) => {
						if (newValue)
							dispatch(
								archiveOrders.actions.modifyFilter({
									dateFrom: newValue.getTime(),
								}),
							);
					}}
					locale={locale}
				/>

				{t(`to`)}
				<DateAndTimePicker
					value={dateTo}
					onChange={(newValue) => {
						if (newValue)
							dispatch(
								archiveOrders.actions.modifyFilter({
									dateTo: newValue.getTime(),
								}),
							);
					}}
					locale={locale}
				/>

				<Row
					style={{
						flexGrow: 1,
						maxWidth: "400px",
					}}
					gaps="5px*"
					align="center"
					sizes="1fr!*2"
				>
					<CompaniesAndTaxiServicesFilter
						companies={companyFilter}
						taxiServices={taxiServiceFilter}
						language={mapLang}
						onChangeCompanies={(companyFilter) => {
							dispatch(
								archiveOrders.actions.modifyFilter({
									companyFilter,
								}),
							);
						}}
						onChangeTaxiServices={(taxiServiceFilter) => {
							dispatch(
								archiveOrders.actions.modifyFilter({
									taxiServiceFilter,
								}),
							);
						}}
					/>
				</Row>

				<Button.Button
					variant="primary"
					disabled={dateRangeHasNoChanges}
					icon={<Icon id="search" size={20} />}
					onClick={applyDateRange}
				/>
			</Row>

			<Row gaps="5px*" align="center">
				<TextBox.TextBox
					placeholder={`${t("search") ?? "Search"}...`}
					value={searchQuery}
					onChange={(searchQuery) => {
						dispatch(
							archiveOrders.actions.modifyFilter({
								searchQuery,
							}),
						);
					}}
				/>
				<Button.Button
					variant="secondary"
					icon={<Icon id="filters" size={20} />}
				/>
				<Button.Button
					variant="secondary"
					icon={<Icon id="export-page" size={20} />}
				/>
			</Row>
		</Row>
	);

	return (
		<Column maxedHeight justify="stretch" align="center">
			<Header>
				<Row
					maxedWidth
					gaps="5px*"
					justify="space-between"
					align="center"
				>
					{leftPart}
					{rightPart}
				</Row>
			</Header>

			<Flex
				maxedWidth
				maxedHeight
				style={{
					paddingInline: "10px",
					paddingBlock: "8px",
				}}
				ref={tableContainer}
			>
				<ArchiveTable
					visibleOrders={visibleOrders}
					tableRef={tableRef}
					tableHeaderHeight={TABLE_HEADER_HEIGHT}
					tableRowHeight={TABLE_ROW_HEIGHT}
					appliedDateRange={appliedDateRange}
				/>
			</Flex>
		</Column>
	);
};

export default Orders;
