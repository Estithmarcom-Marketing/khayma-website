import ShowAll from "@/components/show-all-button";
import SpecialHeader from "@/components/special-header";

export default function MostSaled(){
  return(
    <div>
      <header className="flex justify-between items-center">
        <SpecialHeader title="المنتجات الأكثر مبيعا" size="large" />
        <ShowAll link={`/`} />
      </header>
    </div>
  )
}