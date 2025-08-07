import React from "react";
import { Icon } from "uikit";
import { useTranslation } from "react-i18next";
import StyledLink from "../StyledLink";
import StyledImage from "../StyledImage";
import NavigationLayout from "../NavigationLayout";

interface ILink {
	text: string | string[];
	Image: () => React.ReactElement;
	link: string;
	colorizeFill?: boolean;
	colorizeStroke?: boolean;
}

const links: ILink[] = [
	{
		text: "Заказы",
		Image: () => <Icon id="orders" size={90} />,
		link: "/orders",
	},
	{
		text: [`mainPage.customers.title`],
		Image: () => <Icon id="customers" size={90} />,
		link: "/customers",
	},
	{
		text: [`mainPage.blacklist.title`],
		Image: () => <Icon id="blacklist" size={90} />,
		link: "/blacklist",
	},
	{
		text: [`mainPage.finances.title`],
		Image: () => <Icon id="finances" size={90} />,
		link: "/finances",
	},
	{
		text: [`mainPage.tariffs.title`],
		Image: () => <Icon id="tariffs" size={90} />,
		link: "/tariffs",
	},
	{
		text: [`mainPage.preferences.title`],
		Image: () => <Icon id="reference-book" size={90} />,
		link: "/preferences",
	},
	{
		text: [`mainPage.thirdPartyModules.title`],
		Image: () => <Icon id="third-party-modules" size={90} />,
		link: "/third-party-modules",
	},
	{
		text: [`mainPage.accounts.title`],
		Image: () => <Icon id="accounts" size={90} />,
		colorizeStroke: true,
		link: "/accounts",
	},
	{
		text: [`mainPage.reports.title`],
		Image: () => <Icon id="reports" size={90} />,
		link: "/reports",
	},
	{
		text: [`mainPage.archives.title`],
		Image: () => <Icon id="archives" size={90} />,
		link: "/archives",
	},
	{
		text: [`mainPage.accounting.title`],
		Image: () => <Icon id="accounting2" size={90} />,
		link: "/accounting",
	},
	{
		text: [`settings.title`],
		Image: () => <Icon id="settings" size={90} />,
		link: "/settings",
	},
];

function Navigation() {
	const { t } = useTranslation();

	return (
		<NavigationLayout>
			{links.map((item, i) => (
				<StyledLink key={`${i + 1}`} to={item.link}>
					<StyledImage
						colorizeFill={item.colorizeFill}
						colorizeStroke={item.colorizeStroke}
					>
						<item.Image />
					</StyledImage>

					{t(item.text)}
				</StyledLink>
			))}
		</NavigationLayout>
	);
}

export default Navigation;
