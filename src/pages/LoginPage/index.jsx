import React, { useState } from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import { Column, TextBox, Button, theme } from "uikit";
import Session from "../../redux/services/Session";

const Root = styled(Column)`
	padding: 20px;

	border: 1px solid #f2f2f2;
	border-radius: 5px;

	box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
`;

const Title = styled.div`
	font-family: "Lato";
	font-style: normal;
	font-weight: 700;
	font-size: 16px;
	line-height: 19px;
	text-align: center;

	color: ${theme.colors.primary};
`;

const Label = styled.div`
	font-family: "Lato";
	font-style: normal;
	font-weight: 400;
	font-size: 14px;
	line-height: 17px;

	color: ${theme.colors.secondary};
`;

function LoginPage() {
	const dispatch = useDispatch();
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	return (
		<Root gaps="20px 10px* 20px">
			<Title>Sign in</Title>
			<Label>Login</Label>
			<TextBox.TextBox
				name="login"
				value={username}
				onChange={setUsername}
				placeholder="username"
			/>
			<Label>Password</Label>
			<TextBox.TextBox
				type="password"
				name="password"
				value={password}
				onChange={setPassword}
				placeholder="********"
			/>
			<Button.Button
				text="Login"
				onClick={() => {
					dispatch(Session.login(username, password));
				}}
			/>
		</Root>
	);
}

export default LoginPage;
