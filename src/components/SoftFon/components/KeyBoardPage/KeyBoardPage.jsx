import React from "react";
import TelephoneLines from "./components/TelephoneLines/TelephoneLines";

import styles from "./KeyBoardPage.module.css";

function KeyBoardPage(props) {
	return (
		<div className={styles.wrapper}>
			<div className={styles.header}>Телефон</div>
			<div className={styles.contactsWrapper} />
			<input
				className={styles.searchInput}
				type="number"
				placeholder="Набор номера..."
			/>
			<TelephoneLines />
		</div>
	);
}

export default KeyBoardPage;
