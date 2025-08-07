import classNames from "classnames";
import React from "react";

import styles from "./SubmitAndCancelButtons.module.css";

function SubmitAndCancelButtons(props) {
	return !props.redactAccountType ? (
		<div
			className={styles.wrapper}
			style={{
				justifyContent: props.position === "right" ? "end" : "center",
			}}
		>
			<div className={styles.central}>
				<div
					tabIndex={-1}
					role="button"
					type="submit"
					className={classNames(styles.button, styles.submit)}
					onClick={() => props.handleSubmit()}
				>
					{props.approveText}
				</div>
				<div
					tabIndex={-1}
					role="button"
					className={classNames(styles.button, styles.cancel)}
					onClick={() => props.handleClose(false)}
				>
					{props.cancelText || "Отменить"}
				</div>
			</div>
		</div>
	) : (
		<div className={styles.wrapper}>
			<div className={styles.centralAccount}>
				<div
					tabIndex={-1}
					role="button"
					className={classNames(styles.button, styles.cancel)}
					onClick={() => props.handleDelete()}
				>
					{props.deleteText || "Удалить аккаунт"}
				</div>
				<div className={styles.container}>
					<div
						tabIndex={-1}
						role="button"
						className={classNames(styles.button, styles.cancel)}
						onClick={() => props.handleClose(false)}
					>
						{props.cancelText || "Отменить"}
					</div>
					<div
						tabIndex={-1}
						role="button"
						type="submit"
						className={classNames(styles.button, styles.submit)}
						onClick={() => props.handleSubmit()}
					>
						{props.approveText}
					</div>
				</div>
			</div>
		</div>
	);
}

export default SubmitAndCancelButtons;
