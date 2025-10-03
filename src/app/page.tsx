import { CreateCardButton } from "@/components/card_page/create_card.btn";
import ManageLayout from "@/components/card_page/manage_layout";
import { TabData, Tabs } from "@/components/card_page/tabs";

export default function Home() {
  const tabs: Array<TabData> = [
    { title: "Manage", content: <ManageLayout /> },
    { title: "Subscriptions", content: <div></div> },
  ];

  return (
    <div className="pt-5 px-10">
      <div className="flex flex-row items-center">
        <h1 className="text-3xl font-bold mr-4">Cards</h1>
        <CreateCardButton />
      </div>
      <div className="pt-5">
        <Tabs tabs={tabs} />
      </div>
    </div>
  );
}
