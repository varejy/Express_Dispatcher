import React from "react";
import classNames from "classnames";

import { IconButton } from "@mui/material";
import styles from "./ArrowButton.module.css";

import { SVGgeneral } from "../../utils/generalSprite";

export default function EditButton(props) {
	return (
		<IconButton
			className={classNames(
				styles.editButton,
				props.smallPadding && styles.smallPadding,
			)}
			type="submit"
			aria-label="edit"
			{...props}
		>
			{props.icon ? (
				props.icon
			) : (
				<SVGgeneral className={styles.buttonIcon} id={props.svg} />
			)}
		</IconButton>
	);
}
