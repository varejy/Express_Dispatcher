import React, { Children, useState } from "react";
import styled from "styled-components";
import Root, { ActiveTab, InactiveTab } from "./Root";
import { DriverShiftsTabs } from "../..";

const NavTabs = ({ tab, setTab }) => {
	const setCurrentTab = () => {
		setTab(DriverShiftsTabs.CURRENT);
	};
	const setArchivalTab = () => {
		setTab(DriverShiftsTabs.ARCHIVAL);
	};

	return (
		<Root>
			{tab === DriverShiftsTabs.CURRENT && (
				<>
					<ActiveTab onClick={setCurrentTab}>Текущие смены</ActiveTab>
					<InactiveTab onClick={setArchivalTab}>
						Архивные смены
					</InactiveTab>
				</>
			)}
			{tab === DriverShiftsTabs.ARCHIVAL && (
				<>
					<InactiveTab onClick={setCurrentTab}>Текущие смены</InactiveTab>
					<ActiveTab onClick={setArchivalTab}>
						Архивные смены
					</ActiveTab>
				</>
			)}
		</Root>
	);
};

export default NavTabs;
