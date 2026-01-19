import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Link from "next/link";

export default function SearchInput(){
  return(
    <div className="relative flex-1">
      <Input className="rounded-full px-7" placeholder="ما الذي تبحث عنه" />
      <Link className="py-2 px-5 bg-(--main-color) block w-fit rounded-e-full border-s-transparent duration-300 hover:bg-(--main-hover-color) absolute end-0 top-0 border" href={``}>
        <Search className="text-white" size={18} />
      </Link>
    </div>
  )
}