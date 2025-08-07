import React, { FC, useCallback } from "react";
import classNames from "classnames";
import styles from "./SearchFilter.module.css";

import { SVGgeneral } from "../../utils/generalSprite";
import { useKeyBindSettings } from "../../hooks/useKeyBindSettings";
import SearchType from "../../types/SearchType";

interface Props {
	activeSearchTypes: SearchType[];
	setSearchType: (types: SearchType[]) => void;
}

const SearchFilter: FC<Props> = ({ activeSearchTypes, setSearchType }) => {
	const handleChangeSearchType = useCallback(
		(type: SearchType) => {
			const isActive = activeSearchTypes?.includes(type);

			setSearchType(
				isActive
					? activeSearchTypes.filter((item) => item !== type)
					: [...activeSearchTypes, type],
			);
		},
		[activeSearchTypes, setSearchType],
	);

	useKeyBindSettings("searchFilterStreet", (event) => {
		handleChangeSearchType("street");
		event.preventDefault();
		event.stopPropagation();
	});
	useKeyBindSettings("searchFilterObjects", (event) => {
		handleChangeSearchType("object");
		event.preventDefault();
		event.stopPropagation();
	});
	useKeyBindSettings("searchFilterLocalObjects", (event) => {
		handleChangeSearchType("localObject");
		event.preventDefault();
		event.stopPropagation();
	});

	return (
		<div className={styles.filters}>
			<div
				role="button"
				tabIndex={-3}
				onClick={() => handleChangeSearchType("street")}
				className={classNames(
					styles.filter,
					styles.streets,
					activeSearchTypes.includes("street") &&
						styles.streetsActive,
				)}
				title="Улицы (F1)"
			>
				<SVGgeneral id="streets" />
			</div>
			<div
				role="button"
				tabIndex={-2}
				onClick={() => handleChangeSearchType("object")}
				className={classNames(
					styles.filter,
					styles.objects,
					activeSearchTypes.includes("object") && styles.objectActive,
				)}
				title="Объекты (F2)"
			/>
			<div
				role="button"
				tabIndex={-1}
				onClick={() => handleChangeSearchType("localObject")}
				className={classNames(
					styles.filter,
					styles.any,
					activeSearchTypes.includes("localObject") &&
						styles.anyActive,
				)}
				title="Локальные объекты (F3)"
			/>
		</div>
	);
};

export default SearchFilter;
