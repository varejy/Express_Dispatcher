import React from "react";
import { VariableSizeList as List } from "react-window";
import styles from "./Tips.module.css";

export function TipRow(props) {
	if (!props.title) throw new Error("Incorrect TipRow component usage");
	const { title, description } = props;
	return (
		<div className={styles.tipText}>
			<div className={styles.tipTextTitle}>{title}</div>
			{description && (
				<div className={styles.tipTextDescription}>{description}</div>
			)}
		</div>
	);
}

export default function Tips(props) {
	function Row(listProps) {
		const { data, index } = listProps;
		return (
			<div
				type="button"
				className={styles.tipRow}
				onClick={(event) => {
					props.handleSelectItem(event, data, index, props);
				}}
			>
				{props.stringifyItem(data[index])}
			</div>
		);
	}

	return (
		<div className={styles.tipsContainer}>
			<div className={styles.tipsWrapper}>
				{!props.items?.length ? (
					<div className={styles.tipDefault}>not found</div>
				) : (
					<List
						className={styles.listContainer}
						itemCount={props.items.length}
						itemData={props.items}
						itemSize={props.getItemSize || (() => 60)}
						width={props.width}
						height={props.height}
					>
						{Row}
					</List>
				)}
			</div>
		</div>
	);
}
