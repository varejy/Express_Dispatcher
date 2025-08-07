import React from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "uikit";
import NavigationLayout from "../../../NavigationLayout";
import StyledLink from "../../../StyledLink";
import StyledImage from "../../../StyledImage";

interface ILink {
	text: string | string[];
	Image: () => React.ReactElement;
	link: string;
}

const links: ILink[] = [
	{
		text: [`mainPage.reports.charts.title`],
		Image: () => <Icon id="message-settings" size={90} />,
		link: "/reports/charts",
	},
];

function Reports() {
	const { t } = useTranslation();

	return (
		<NavigationLayout>
			{links.map((item, i) => (
				<StyledLink key={`${i + 1}`} to={item.link}>
					<StyledImage>
						<item.Image />
					</StyledImage>

					{t(item.text)}
				</StyledLink>
			))}
		</NavigationLayout>
	);
}

export default Reports;
