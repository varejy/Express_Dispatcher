import React from "react";

import styles from "./KeyBoard.module.css";

function KeyBoard(props) {
	return (
		<div className={styles.buttonsWrapper}>
			<div className={styles.button}>1</div>
			<div className={styles.button}>2</div>
			<div className={styles.button}>3</div>
			<div className={styles.button}>4</div>
			<div className={styles.button}>5</div>
			<div className={styles.button}>6</div>
			<div className={styles.button}>7</div>
			<div className={styles.button}>8</div>
			<div className={styles.button}>9</div>
			<div className={styles.button}>*</div>
			<div className={styles.button}>0</div>
			<div className={styles.button}>#</div>
		</div>
	);
}

export default KeyBoard;
