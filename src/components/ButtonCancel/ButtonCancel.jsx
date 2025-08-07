import React from "react";
import { IconButton } from "@mui/material";
import styles from "./ButtonCancel.module.css";

export default function ButtonCancel(props) {
	return (
		<div {...props}>
			<IconButton
				className={styles.deleteButton}
				type="submit"
				aria-label="cancel"
			>
				<div className={styles.deleteIcon} />
			</IconButton>
		</div>
	);
}
