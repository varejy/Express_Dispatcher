import styled from "styled-components";

const ButtonGroup = styled.div`
	display: flex;

	flex-direction: column;
	flex-wrap: nowrap;

	gap: 1px;

	& > * {
		box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.15);

		border-radius: 0;

		&:first-child {
			border-radius: 5px 5px 0 0;
		}

		&:last-child {
			border-radius: 0 0 5px 5px;
		}
	}
`;

export default ButtonGroup;
