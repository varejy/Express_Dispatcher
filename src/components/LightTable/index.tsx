import styled from "styled-components";
import { Table, theme } from "uikit";
import styles from "./styles";

const LightTable = styled(Table)`
	.rs-table-row-header {
		box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.08);

		& .rs-table-cell-header {
			${styles.cell("header")}
		}
	}

	.rs-table-row:not(.rs-table-row-header) {
		.rs-table-cell-first,
		.rs-table-cell-last {
			border-bottom: none !important;
		}

		&:hover {
			z-index: 1;
		}

		&.selected {
			.rs-table-cell {
				background-color: #eaf8fe !important;
			}

			&:hover {
				& .rs-table-cell {
					background-color: #e2f5fe !important;
				}
			}
		}

		&.not-active {
			.rs-table-cell,
			.rs-table-cell-content {
				color: ${theme.colors.disabled_text} !important;
			}
		}

		& .rs-table-cell {
			${styles.cell("body")}
		}
	}
`;

declare namespace LightTable {
	type Ref = Table.Ref;
	type Props = Table.Props;
}

export default LightTable;
