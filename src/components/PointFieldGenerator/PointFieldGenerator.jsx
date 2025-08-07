/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
import classNames from "classnames";
import React from "react";

import styles from "./PointFieldGenerator.module.css";

function PointFieldGenerator(props) {
	return (
		<div className={styles.wrapper}>
			<div className={styles.title}>
				{props.title}
				{props.components[1]}
			</div>
			<div
				className={classNames(
					styles.field,
					props.alignStart && styles.alignStart,
					props.small && styles.small,
				)}
			>
				<div className={styles.positionSetBtns}>
					<div
						tabIndex={-1}
						role="button"
						className={classNames(styles.positionBtn, styles.top)}
						onClick={() =>
							props.setPosition(
								"top",
								props.index,
								props.index - 1,
							)
						}
					/>
					<div
						tabIndex={-1}
						role="button"
						className={classNames(
							styles.positionBtn,
							styles.bottom,
						)}
						onClick={() =>
							props.setPosition(
								"bottom",
								props.index,
								props.index + 1,
							)
						}
					/>
				</div>
				{props.components
					.filter((item, i) => i !== 1)
					.map((item) => item)}
			</div>
		</div>
	);
}

export default PointFieldGenerator;
