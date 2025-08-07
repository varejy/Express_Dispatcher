import React from "react";

import classNames from "classnames";

import styles from "./CallNotification.module.css";

function CallNotification(props) {
	return (
		<div className={styles.wrapper}>
			<span className={styles.contentWrapper}>
				<div className={classNames(styles.image, styles.item)} />
				<div className={classNames(styles.text)}>
					<div className={styles.name}>
						{props.number || "+380987654332"}
					</div>
					<div className={styles.number}>
						{props.number || " +380987654332"}
					</div>
				</div>
			</span>
			<div className={classNames(styles.buttons, styles.item)}>
				<div className={classNames(styles.item, styles.accept)} />
				<div className={classNames(styles.item, styles.reject)} />
			</div>
		</div>
	);
}

export default CallNotification;
