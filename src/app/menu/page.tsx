import MenuView from "@/components/MenuView";
import { getMenu } from "@/content/jbar";

export const revalidate = 600;

export default async function MenuPage() {
  const menu = await getMenu();
  return (
    <MenuView
      MENU={menu.sections}
      HAPPY_HOUR_SHAREABLES={menu.shareables}
      HAPPY_HOUR_BEVERAGES={menu.beverages}
      happyHourHours={menu.happyHourHours}
    />
  );
}
