import Link from "next/link";
import { getSortedServerData } from "@/lib/servers";
import { getSortedModsData, getAllGames } from "@/lib/mods";
import { getCachedModsData } from "@/lib/modCached";
import { pickRandomMods } from "@/lib/randomMods";
import type { ServerData } from "@/types/ServerData";
import type { ModData } from "@/types/ModsData";
import TopNav from "./TopNav";
import Nav from "./Nav";
import OptimizedImage from "@/components/OptimizedImages"
import PopularTags from "@/components/PopularTags";
import AdBanner from '@/components/AdBanner';

type Props = {
  exclude?: string;
};


const Sidebar = ({ exclude }: Props) => {
  const servers: ServerData[] = getSortedServerData();
  const games = getAllGames();
  const allMods: ModData[] = getCachedModsData();
  const randoms = pickRandomMods(allMods, 3, exclude);

  const uniqueGames = Array.from(
    new Map(servers.map((s) => [s.gameSlug, s])).values()
  );

  if (randoms.length === 0) return null;

  return (
    <aside className="hidden md:w-[20%] md:flex md:gap-5 md:flex-col md:p-[25px] border-l-1 border-(--color-5)">

      <div className="shadow">
        <h4>Моди для:</h4>
        <TopNav games={games} variant="logos" className="items-center flex-col py-5" />
        {/*<Nav games={games} variant="logos" position="sidebar" className="" />*/}
      </div>
      <div className="shadow">
        <AdBanner type="skyscraper" />
      </div>
      <div className="shadow">
        <h4>Сервери для:</h4>
        <ul>
          {uniqueGames.map((server) => (
            <li key={server.gameSlug}>
              <Link href={`/game-servers/${server.gameSlug}`}>
                {server.game}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="shadow pb-1">
        <Link href={`/articles`} className=" !text-(--primary-color-1)">Статті та новини</Link>
      </div>
      <div className="mt-10">
        <h4>Інші моди:</h4>
        <ul className="space-y-1 py-5">
          {randoms.map((mod) => (
            <li key={mod.slug} className=" p-2 rounded hover:opacity-90 transition hover:shadow">
              <Link href={`/mods/${mod.gameSlug}/${mod.slug}`} className="block">
                <div className="flex gap-3 flex-col items-center">
                  <OptimizedImage
                    src={mod.image_first}
                    alt={`${mod.mod_name} для ${mod.game}`}
                    width={140}
                    className="object-cover rounded"
                  />
                  <div className="">
                    <div className="text-sm text-(--primary-color-1) font-medium">{mod.title_ua}</div>
                    <div className="text-xs text-(--color-1)">{mod.game}</div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <PopularTags />
    </aside >
  );
}
export default Sidebar;
