/* eslint-disable no-shadow */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-confusing-arrow */
/* eslint-disable no-nested-ternary */

import React from "react";
import classNames from "classnames";
import { useSelector, useDispatch } from "react-redux";
import { VariableSizeList as List } from "react-window";

import { Input } from "semantic-ui-react";
import { useDebouncedCallback } from "use-debounce/lib";
import styles from "./TextInputMap.module.css";
import setTips from "../../redux/actions/Map/setTips";
import stringifyGeoObjectBreakString from "../../utils/stringifyGeoObjectBreakString";
import getNearestAddress from "../../redux/services/Map/getNearestAddress";
import { testData } from "../../redux/reducers/session";

export default function TextInputMap(props) {
	let classes = styles.textInput;
	if (props.className) {
		classes = classNames(classes, props.className);
	}
	const {
		tips: { tips, index, type, field },
		points,
	} = useSelector((state) => state.mapReducer);
	const dispatch = useDispatch();
	const { globalLang } = testData;
	const findNearestHouse = () => {
		dispatch(
			getNearestAddress({
				...points[type][index],
				index,
				field,
				type,
			}),
		);
	};

	// useEffect(() => {
	//   if (index !== -1) {
	//     const point = points[type][index];
	//     console.log([...new Set(point.name.addition)], "VALUES");
	//     dispatch(
	//       setPoint({
	//         typePoints: type,
	//         index,
	//         point: {
	//           ...point,
	//           name: {
	//             ...point.name,
	//             addition: [...new Set(point.name.addition)],
	//           },
	//         },
	//       })
	//     );
	//     dispatch(
	//       setTips({
	//         tips: [...new Set(tips)],
	//         index: props.index,
	//         type: props.type,
	//         field: props.field,
	//       })
	//     );
	//   }
	// }, [index !== -1 && points[type][index].local.value]);

	const debounceFunction = useDebouncedCallback(findNearestHouse, 300);
	const positionTips =
		props.type !== "localObjects"
			? props.field === "city"
				? 31
				: props.field === "name"
				? 31
				: 31
			: props.field === "city"
			? 41
			: props.field === "name"
			? 41
			: 41;
	const handleCloseTips = () => () => {
		dispatch(
			setTips({
				tips: [],
				index: -1,
				type: "",
				field: "",
			}),
		);
	};

	const Row = ({ index, data, style }) => {
		const item = field !== "local" && {
			...data[index].object.language[globalLang],
			houseNumbers: "",
		};

		return (
			<div
				tabIndex={-1}
				role="button"
				className={styles.tip}
				type="button"
				title={item.categories && item.categories}
				onClick={() => {
					props.onChangePoint(
						data[index],
						props.field,
						props.index,
						props.type,
						["addition", "value"],
						"click",
					);

					props.field !== "name"
						? handleCloseTips()()
						: handleCloseTips;
				}}
				style={style}
			>
				{props.field !== "local" && item.object !== undefined ? (
					<div className={styles.tipText}>
						<div className={styles.tipTextTitle}>
							{item.object}
							{item.groupTitle && item.groupTitle
								? ` (${item.groupTitle})`
								: ""}
						</div>
						<div className={styles.tipTextDescription}>
							{item.address}
						</div>
					</div>
				) : props.field !== "local" ? (
					<div className={styles.tipText}>
						<div className={styles.tipTextTitle}>
							{
								stringifyGeoObjectBreakString(
									field,
									item,
									props,
								)[0]
							}
						</div>
						<div className={styles.tipTextDescription}>
							{
								stringifyGeoObjectBreakString(
									field,
									item,
									props,
								)[1]
							}
						</div>
					</div>
				) : (
					<div className={styles.tipText}>
						<div className={styles.tipTextTitle}>
							{data[index].number}
						</div>
					</div>
				)}
			</div>
		);
	};

	const Tips = (values, local) => {
		const getItemSize = () => {
			if (local) return 50;
			return 60;
		};

		return (
			<div className={styles.tips} style={{ top: positionTips }}>
				<div className={styles.tipsWrapp}>
					<List
						className={styles.adviceContainer}
						height={174}
						itemCount={!local ? values.length : values.length}
						itemData={values}
						itemSize={getItemSize}
						width={props.field !== "local" ? 380 : 100}
					>
						{Row}
					</List>
				</div>
			</div>
		);
	};
	tips.length === 0 &&
		index === props.index &&
		type === props.type &&
		field === "local" &&
		props.field === "local" &&
		debounceFunction();
	return (
		<div className={styles.wrapper}>
			<Input
				{...props}
				input={{ autocomplete: "new-password" }}
				spellcheck="false"
				className={classes}
			/>
			{props.value.length !== 0 &&
				(tips.length !== 0
					? index === props.index &&
					  type === props.type &&
					  field === props.field &&
					  Tips(tips, props.field === "local")
					: index === props.index &&
					  type === props.type &&
					  field === props.field &&
					  field !== "local" &&
					  props.field !== "local" && (
							<div
								className={styles.tipsDefault}
								style={{
									width: props.field !== "local" ? 380 : 105,
									top: positionTips,
								}}
							>
								<div className={styles.tipsWrapp}>
									<div className={styles.tipDefault}>
										Ничего не найдено
									</div>
								</div>
							</div>
					  ))}
		</div>
	);
}
