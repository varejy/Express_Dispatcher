import classNames from "classnames";
import React, { useState } from "react";

import styles from "./TelephoneLines.module.css";

function TelephoneLines() {
	const [activeButton, setActiveButton] = useState(0);
	return (
		<div className={styles.buttons}>
			<div
				className={classNames(
					styles.button,
					activeButton === 1 && styles.activeButton,
				)}
				aria-hidden
				onClick={() => setActiveButton(1)}
			>
				1 линия
			</div>
			<div
				className={classNames(
					styles.button,
					activeButton === 2 && styles.activeButton,
				)}
				aria-hidden
				onClick={() => setActiveButton(2)}
			>
				2 линия
			</div>
			<div
				className={classNames(
					styles.button,
					activeButton === 3 && styles.activeButton,
				)}
				aria-hidden
				onClick={() => setActiveButton(3)}
			>
				3 линия
			</div>
			<div
				className={classNames(
					styles.button,
					activeButton === 4 && styles.activeButton,
				)}
				aria-hidden
				onClick={() => setActiveButton(4)}
			>
				4 линия
			</div>
		</div>
	);
}

export default TelephoneLines;
