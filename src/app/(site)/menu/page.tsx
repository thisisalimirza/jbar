import MenuView from "@/components/MenuView";
import { content } from "@/content/site";

export const revalidate = 60;

export default async function MenuPage() {
  const menu = await content.getMenu();
  return <MenuView menu={menu} />;
}
